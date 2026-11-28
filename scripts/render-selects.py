#!/usr/bin/env python3
"""Render a destination's SELECTS collection into its static HTML page."""

import argparse
from html import escape
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
START = '      <!-- BEGIN SELECTS -->\n'
END = '      <!-- END SELECTS -->'

PLATFORM_LABELS = {
    'attraction_guide': '景點資料',
    'related_attraction_guide': '相關景點資料',
    'direct_product': '預訂產品',
    'alternative_provider_product': '其他營運商產品',
    'related_product': '相關產品',
    'product_reference': '產品參考',
}


def link(url, label):
    return f'<a href="{escape(url)}">{escape(label)}</a>'


def time_tag(date):
    return f'<time datetime="{escape(date)}">{escape(date)}</time>'


def visual(item):
    if media := item.get('media'):
        credit = link(media['sourceUrl'], media['credit'])
        license_link = link(media['licenseUrl'], media['license'])
        return f'''            <figure class="selects-visual">
              <img src="{escape(media['src'])}" alt="{escape(media['alt'])}" width="{media['width']}" height="{media['height']}" loading="lazy" decoding="async">
              <figcaption>目的地參考相 · {credit} · {license_link} · 橫幅裁切</figcaption>
            </figure>'''
    return f'''            <div class="selects-visual selects-type" aria-hidden="true">
              <span lang="en">{escape(item['title']['en'])}</span>
            </div>'''


def schedule_entry(entry):
    dates = [time_tag(entry[key]) for key in ('startDate', 'endDate') if entry[key]]
    date_range = ' 至 '.join(dates)
    return f"<li>{escape(entry['label'])}{' · ' + date_range if date_range else ''}</li>"


def card(item, featured):
    title = escape(item['title']['zh-HK'])
    chapter = item['itineraryChapter']
    official_url = item['officialWebsiteUrl']
    booking_url = item['officialBookingUrl']
    actions = []
    if official_url and official_url != booking_url:
        actions.append(link(official_url, '官方資訊'))
    if booking_url:
        actions.append(link(booking_url, item['officialBookingLabel']))
    actions.append(link('#' + chapter['id'], chapter['title']['zh-HK'] + ' ↗'))

    platform_links = []
    for platform in item['platformLinks']:
        kind = PLATFORM_LABELS[platform['type']]
        listing = link(platform['url'], platform['provider'] + ' · ' + platform['label'])
        availability = {
            'listing_verified_inventory_unchecked': ' · 指定日期庫存待查',
            'listing_verified_no_live_booking_options_seen': ' · 核對時未見可用預訂選項',
        }.get(platform['verification'], '')
        platform_links.append(f'<li>{listing} <small>（{kind}{availability}）</small></li>')
    platform_section = ''
    if platform_links:
        platform_section = f'''
                  <p><strong>平台研究及產品參考</strong></p>
                  <ul>{''.join(platform_links)}</ul>'''

    sources = ''.join(
        f"<li>{link(source['url'], source['name'])} · {escape(source['supports'])}</li>"
        for source in item['sources']
    )
    schedule = ''.join(schedule_entry(entry) for entry in item['seasonalRelevance'])
    checks = ''.join(f'<li>{escape(note)}</li>' for note in item['requiresConfirmation'])
    firsthand = item['creatorExperience']['isFirsthandVerified']
    creator = '創作者親身體驗已確認' if firsthand else '創作者親身體驗待確認'
    editorial = '編輯主選' if featured else '編輯精選'
    tags = escape(' '.join(item['filterTags']))
    modifier = ' selects-card--featured' if featured else ''

    return f'''          <article class="selects-card{modifier}" data-selects-tags="{tags}" data-selects-area="{escape(item['destination'])}">
{visual(item)}
            <div class="selects-card-copy">
              <p class="selects-meta">{escape(item['destinationLabel'])} <span aria-hidden="true">／</span> {escape(item['category']['label'])}</p>
              <h3>{title}</h3>
              <p class="selects-editorial"><span lang="en">NEXT STOP.</span> {editorial}</p>
              <p>{escape(item['editorialDescription'])}</p>
              <p class="selects-area">{escape(item['area'])}</p>
              <ul class="selects-links"><li>{'</li><li>'.join(actions)}</li></ul>
              <details class="selects-notes">
                <summary>季節、連結及資料來源<span class="selects-sr-only"> · {title}</span></summary>
                <div>
                  <p>{escape(item['whyConsider'])}</p>
                  <ul>{schedule}</ul>
                  <p><strong>出發前核對</strong></p>
                  <ul>{checks}</ul>{platform_section}
                  <p><strong>資料來源</strong> · 最後核對 {time_tag(item['lastVerifiedDate'])}</p>
                  <ul>{sources}</ul>
                  <p>{creator}</p>
                </div>
              </details>
            </div>
          </article>'''


def collection(data):
    presentation = data['presentation']
    featured_id = presentation['featuredId']
    items = sorted(data['experiences'], key=lambda item: (item['id'] != featured_id, item['priority']))
    if sum(item['id'] == featured_id for item in items) != 1:
        raise ValueError('The collection must identify exactly one featured experience.')

    filters = []
    for entry in presentation['filters']:
        filters.append(
            f'            <button type="button" data-selects-filter="{escape(entry["id"])}" aria-pressed="false" '
            f'aria-label="{escape(entry["label"])} · {escape(entry["translation"])}" lang="en">{escape(entry["label"])}</button>'
        )
    areas = '\n'.join(
        f'              <option value="{escape(chapter["id"])}">{escape(chapter["title"]["zh-HK"].split("・", 1)[0])}</option>'
        for chapter in data['chapters']
    )
    cards = '\n'.join(card(item, item['id'] == featured_id) for item in items)
    plan = presentation['plan']
    creator_note = '已確認嘅親身體驗會喺個別條目標示。'
    if not any(item['creatorExperience']['isFirsthandVerified'] for item in items):
        creator_note = '呢輯嘅創作者親身體驗待確認。'

    return f'''      <section class="selects-collection" id="selects" data-selects aria-labelledby="selects-title">
        <header class="selects-heading">
          <p class="selects-kicker" lang="en">NEXT STOP. SELECTS</p>
          <h2 id="selects-title">{escape(presentation['title'])}</h2>
          <p>{escape(presentation['description'])}</p>
          <details class="selects-method">
            <summary>編選方法 · 資料核對於 {time_tag(data['lastVerifiedDate'])}</summary>
            <dl>
              <dt><span lang="en">NEXT STOP.</span> 編輯精選</dt>
              <dd>{escape(data['editorialMethod']['selection'])}</dd>
              <dt>平台研究</dt>
              <dd>景點指南、相關產品同預訂頁各有標示。指定日期嘅名額及營運以官方或平台資料為準。</dd>
              <dt>創作者親身體驗</dt>
              <dd>{creator_note}</dd>
            </dl>
          </details>
        </header>
        <div class="selects-controls" data-selects-controls hidden>
          <div class="selects-filters" role="group" aria-label="按體驗類別篩選">
            <button type="button" data-selects-filter="all" aria-pressed="true" aria-label="All · 全部" lang="en">All</button>
{chr(10).join(filters)}
          </div>
          <label class="selects-region">地區
            <select data-selects-region>
              <option value="all">所有地區</option>
{areas}
            </select>
          </label>
          <p class="selects-count" data-selects-count role="status"></p>
        </div>
        <div class="selects-empty" data-selects-empty hidden>
          <p>呢個類別喺所選地區暫時未有精選。試下其他類別或地區。</p>
          <button type="button" data-selects-reset>顯示全部體驗</button>
        </div>
        <div class="selects-grid">
{cards}
        </div>
        <p class="selects-plan">{link(plan['href'], plan['label'] + ' →')}</p>
      </section>
'''


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('destination', help='Name of the JSON file without its extension')
    parser.add_argument('--check', action='store_true', help='Fail if the checked-in HTML needs regeneration')
    args = parser.parse_args()
    data_path = ROOT / 'assets/data/activities' / f'{args.destination}.json'
    data = json.loads(data_path.read_text(encoding='utf-8'))
    page = ROOT / data['itinerarySource']['file']
    original = page.read_text(encoding='utf-8')
    before, found_start, rest = original.partition(START)
    _, found_end, after = rest.partition(END)
    if not found_start or not found_end:
        parser.error(f'{page.name} needs the SELECTS comment markers')
    rendered = before + START + collection(data) + END + after
    if args.check:
        if rendered != original:
            parser.exit(1, f'Rendered SELECTS markup is stale in {page.name}.\n')
        print(f'{page.name}: SELECTS markup is current')
    else:
        page.write_text(rendered, encoding='utf-8')


if __name__ == '__main__':
    main()
