import requests
from bs4 import BeautifulSoup
import logging

logger = logging.getLogger(__name__)

SPRINTWIN_URL = "https://www.sprintwin.com"

def fetch_odds() -> list[dict]:
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        }

        response = requests.get(SPRINTWIN_URL, headers=headers, timeout=10)

        if response.status_code != 200:
            logger.warning(f"Sprintwin returned status {response.status_code}")
            return []

        soup = BeautifulSoup(response.text, 'lxml')
        odds = []

        for section in soup.find_all('div', class_=['market', 'event', 'offer']):
            try:
                event_elem = section.find_previous_sibling() or section
                event_name = section.get('data-name') or section.get_text(strip=True)[:100]

                price_elems = section.find_all('span', class_=['price', 'odds'])
                for price_elem in price_elems:
                    odds_text = price_elem.get_text(strip=True)
                    try:
                        odds_value = float(odds_text)
                        if odds_value > 1:
                            odds.append({
                                'bookmaker': 'Sprintwin',
                                'event': event_name,
                                'market': 'Match Winner',
                                'odds': odds_value,
                                'sport': detect_sport(event_name)
                            })
                    except ValueError:
                        continue

            except Exception as e:
                logger.debug(f"Error parsing Sprintwin section: {e}")
                continue

        return odds

    except Exception as e:
        logger.error(f"Sprintwin fetch error: {e}")
        return []

def detect_sport(event_name: str) -> str:
    event_lower = event_name.lower()
    if 'football' in event_lower or 'soccer' in event_lower:
        return 'soccer'
    elif 'basketball' in event_lower or 'nba' in event_lower:
        return 'basketball'
    elif 'tennis' in event_lower:
        return 'tennis'
    return 'soccer'