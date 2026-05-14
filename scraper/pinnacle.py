import requests
from bs4 import BeautifulSoup
import logging
import os

logger = logging.getLogger(__name__)

PINNACLE_URL = "https://www.pinnacle.com"

def fetch_odds() -> list[dict]:
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        }

        response = requests.get(PINNACLE_URL, headers=headers, timeout=10)

        if response.status_code != 200:
            logger.warning(f"Pinnacle returned status {response.status_code}")
            return []

        soup = BeautifulSoup(response.text, 'lxml')
        odds = []

        for section in soup.find_all('div', class_=['sport', 'event']):
            try:
                event_name = section.get('data-name') or section.get_text(strip=True)
                markets = section.find_all('span', class_='price')

                for market in markets:
                    odds_line = market.get_text(strip=True)
                    try:
                        odds_value = float(odds_line)
                        odds.append({
                            'bookmaker': 'Pinnacle',
                            'event': event_name[:100],
                            'market': 'Match Winner',
                            'odds': odds_value,
                            'sport': detect_sport(event_name)
                        })
                    except ValueError:
                        continue

            except Exception as e:
                logger.debug(f"Error parsing section: {e}")
                continue

        return odds

    except Exception as e:
        logger.error(f"Pinnacle fetch error: {e}")
        return []

def detect_sport(event_name: str) -> str:
    event_lower = event_name.lower()
    if 'football' in event_lower or 'soccer' in event_lower:
        return 'soccer'
    elif 'basketball' in event_lower or 'nba' in event_lower:
        return 'basketball'
    elif 'tennis' in event_lower:
        return 'tennis'
    elif 'hockey' in event_lower or 'nhl' in event_lower:
        return 'hockey'
    return 'soccer'