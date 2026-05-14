import os
import requests
import logging

logger = logging.getLogger(__name__)

WEBHOOK_URL = os.getenv('SCRAPER_WEBHOOK_URL', 'http://localhost:3000/api/scraper-webhook')

def send_to_webhook(arb_data: dict) -> bool:
    try:
        response = requests.post(
            WEBHOOK_URL,
            json=arb_data,
            headers={'Content-Type': 'application/json'},
            timeout=10
        )

        if response.status_code == 200:
            logger.info(f"Webhook sent: {arb_data['event'][:50]} ROI {arb_data['roi_percent']}%")
            return True
        else:
            logger.warning(f"Webhook failed: {response.status_code}")
            return False

    except requests.exceptions.RequestException as e:
        logger.error(f"Webhook error: {e}")
        return False