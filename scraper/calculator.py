from datetime import datetime, timedelta
from typing import List, Dict

def find_arbs(pinnacle_odds: List[dict], sprintwin_odds: List[dict]) -> List[dict]:
    arbs = []

    pinnacle_by_event = {}
    for odd in pinnacle_odds:
        key = normalize_event(odd['event'])
        if key not in pinnacle_by_event:
            pinnacle_by_event[key] = []
        pinnacle_by_event[key].append(odd)

    sprintwin_by_event = {}
    for odd in sprintwin_odds:
        key = normalize_event(odd['event'])
        if key not in sprintwin_by_event:
            sprintwin_by_event[key] = []
        sprintwin_by_event[key].append(odd)

    for event_key in pinnacle_by_event:
        if event_key not in sprintwin_by_event:
            continue

        pinnacle_options = pinnacle_by_event[event_key]
        sprintwin_options = sprintwin_by_event[event_key]

        for p_opt in pinnacle_options:
            for s_opt in sprintwin_options:
                arb = check_arb(p_opt, s_opt)
                if arb:
                    arbs.append(arb)

                arb_reverse = check_arb(s_opt, p_opt)
                if arb_reverse:
                    arbs.append(arb_reverse)

    return arbs

def check_arb(opt_a: dict, opt_b: dict) -> dict | None:
    odds_a = opt_a['odds']
    odds_b = opt_b['odds']

    implied_a = 1 / odds_a
    implied_b = 1 / odds_b
    total = implied_a + implied_b

    if total >= 1:
        return None

    roi = ((1 - total) / total) * 100

    total_stake = 1000
    stake_a = total_stake / odds_a
    stake_b = total_stake / odds_b
    profit = total_stake * roi / 100

    return {
        'sport': opt_a['sport'],
        'event': opt_a['event'],
        'market': 'Match Winner',
        'bookmaker_a': opt_a['bookmaker'],
        'odds_a': round(odds_a, 2),
        'bookmaker_b': opt_b['bookmaker'],
        'odds_b': round(odds_b, 2),
        'roi_percent': round(roi, 2),
        'stake_suggestion_a': round(stake_a, 2),
        'stake_suggestion_b': round(stake_b, 2),
        'found_at': datetime.now().isoformat(),
        'expires_at': (datetime.now() + timedelta(minutes=30)).isoformat()
    }

def normalize_event(event_name: str) -> str:
    return event_name.lower().strip()[:50]