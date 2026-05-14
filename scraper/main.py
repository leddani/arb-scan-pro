from datetime import datetime, timedelta
import logging
from apscheduler.schedulers.blocking import BlockingScheduler
from pinnacle import fetch_odds as fetch_pinnacle
from sprintwin import fetch_odds as fetch_sprintwin
from calculator import find_arbs
from webhook import send_to_webhook

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def job():
    logger.info(f"[{datetime.now().isoformat()}] Running arbitrage scan...")

    pinnacle_odds = fetch_pinnacle()
    sprintwin_odds = fetch_sprintwin()

    if not pinnacle_odds or not sprintwin_odds:
        logger.warning("Missing odds from one or more bookmakers")
        return

    arbs = find_arbs(pinnacle_odds, sprintwin_odds)

    logger.info(f"Found {len(arbs)} arbitrage opportunities")

    for arb in arbs:
        send_to_webhook(arb)

    logger.info(f"Sent {len(arbs)} opportunities to webhook")

if __name__ == "__main__":
    scheduler = BlockingScheduler()
    scheduler.add_job(job, 'interval', seconds=90, id='arb_scanner')

    logger.info("Starting ARB.SCAN scraper daemon (90s interval)")
    job()

    scheduler.start()