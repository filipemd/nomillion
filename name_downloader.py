import asyncio
import aiohttp
import json
import sys

URL = "https://servicodados.ibge.gov.br/api/v3/nomes/2022/localidade/0/ranking/nome"

TOTAL_PAGES = 5000
CONCURRENCY = 20

output = sys.argv[1] if len(sys.argv) > 1 else "output.txt"

async def fetch(session, semaphore, page):
    async with semaphore:
        async with session.get(URL, params={"page": page}) as response:
            response.raise_for_status()
            return await response.json()


async def main():
    semaphore = asyncio.Semaphore(CONCURRENCY)
    connector = aiohttp.TCPConnector(limit=CONCURRENCY)

    async with aiohttp.ClientSession(connector=connector) as session:
        with open(output, "w", encoding="utf-8") as file:

            for start in range(1, TOTAL_PAGES + 1, CONCURRENCY):
                pages = range(
                    start,
                    min(start + CONCURRENCY, TOTAL_PAGES + 1)
                )

                tasks = [
                    fetch(session, semaphore, page)
                    for page in pages
                ]

                results = await asyncio.gather(*tasks)

                for data in results:
                    for item in data["items"]:
                        file.write(item["nome"] + "\n")


asyncio.run(main())
