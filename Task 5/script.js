      const cryptoContainer = document.getElementById("crypto-container");
      const converterCoins = [
        "bitcoin",
        "ethereum",
        "tether",
        "binancecoin",
        "solana",
        "ripple",
        "usd-coin",
        "cardano",
        "dogecoin",
        "avalanche-2",
        "tron",
        "polkadot",
        "polygon",
        "shiba-inu",
        "litecoin",
        "chainlink",
        "internet-computer",
        "uniswap",
        "stellar",
        "wrapped-bitcoin",
        "inr",
      ];

      const coinsForDisplay = [
        "bitcoin",
        "ethereum",
        "solana",
        "binancecoin",
        "ripple",
        "cardano",
        "dogecoin",
        "polkadot",
        "avalanche-2",
        "chainlink",
      ];

      async function fetchCryptoPrices() {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${coinsForDisplay.join(
            ","
          )}&order=market_cap_desc&sparkline=true&price_change_percentage=24h`
        );
        const data = await response.json();
        cryptoContainer.innerHTML = "";

        const gainers = data
          .filter((c) => c.price_change_percentage_24h > 0)
          .sort(
            (a, b) =>
              b.price_change_percentage_24h - a.price_change_percentage_24h
          )
          .slice(0, 5);
        const losers = data
          .filter((c) => c.price_change_percentage_24h < 0)
          .sort(
            (a, b) =>
              a.price_change_percentage_24h - b.price_change_percentage_24h
          )
          .slice(0, 5);

        document.getElementById("gainers").innerHTML = gainers
          .map(
            (g) =>
              `<li>${g.name}: +${g.price_change_percentage_24h.toFixed(
                2
              )}%</li>`
          )
          .join("");
        document.getElementById("losers").innerHTML = losers.length
          ? losers
              .map(
                (l) =>
                  `<li>${l.name}: ${l.price_change_percentage_24h.toFixed(
                    2
                  )}%</li>`
              )
              .join("")
          : `<li class="text-gray-300 italic">No major losers in the past 24h 🎉</li>`;

        data.forEach((coin, index) => {
          const card = document.createElement("div");
          card.className =
            "bg-gray-800 rounded-xl p-4 shadow-md hover:shadow-xl cursor-pointer";
          card.onclick = () => showModal(coin.id, coin.name);

          card.innerHTML = `
          <h2 class="text-xl font-semibold mb-2 flex items-center">
            <img src="${coin.image}" alt="${coin.name}" class="w-6 h-6 mr-2" />
            ${coin.name} (${coin.symbol.toUpperCase()})
          </h2>
          <p class="text-lg mb-1">💵 $${coin.current_price.toLocaleString()}</p>
          <p class="mb-1">📊 Market Cap: $${coin.market_cap.toLocaleString()}</p>
          <p class="mb-4">📈 Volume: $${coin.total_volume.toLocaleString()}</p>
          <canvas id="chart-${index}" height="100"></canvas>
        `;

          cryptoContainer.appendChild(card);

          new Chart(
            document.getElementById(`chart-${index}`).getContext("2d"),
            {
              type: "line",
              data: {
                labels: Array(coin.sparkline_in_7d.price.length).fill(""),
                datasets: [
                  {
                    data: coin.sparkline_in_7d.price,
                    borderColor: "#3b82f6",
                    borderWidth: 2,
                    pointRadius: 0,
                    backgroundColor: "transparent",
                  },
                ],
              },
              options: {
                scales: { x: { display: false }, y: { display: false } },
                plugins: { legend: { display: false } },
              },
            }
          );
        });
      }

      async function showModal(id, name) {
        document.getElementById(
          "modal-title"
        ).textContent = `📈 ${name} - All Time Chart`;
        document.getElementById("modal").classList.remove("hidden");

        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=7`
        );
        const chartData = await res.json();
        const prices = chartData.prices.map((p) => ({
          x: new Date(p[0]),
          y: p[1],
        }));

        const ctx = document.getElementById("modal-chart").getContext("2d");
        if (window.modalChart) window.modalChart.destroy();
        window.modalChart = new Chart(ctx, {
          type: "line",
          data: {
            datasets: [
              {
                label: `${name} Price`,
                data: prices,
                borderColor: "#8b5cf6",
                borderWidth: 2,
              },
            ],
          },
          options: {
            scales: {
              x: {
                type: "time",
                time: { unit: "month" },
                ticks: { color: "#fff" },
              },
              y: { ticks: { color: "#fff" } },
            },
            plugins: { legend: { labels: { color: "#fff" } } },
          },
        });
      }

      function closeModal() {
        document.getElementById("modal").classList.add("hidden");
      }

      function toggleDarkMode() {
        const body = document.getElementById("body");
        body.classList.toggle("bg-gray-900");
        body.classList.toggle("bg-white");
        body.classList.toggle("text-white");
        body.classList.toggle("text-black");
      }

      function filterCoins() {
        const input = document
          .getElementById("searchInput")
          .value.toLowerCase();
        const cards = document.querySelectorAll("#crypto-container > div");
        cards.forEach((card) => {
          const name = card.querySelector("h2").textContent.toLowerCase();
          card.style.display = name.includes(input) ? "block" : "none";
        });
      }

      async function loadConverterOptions() {
        const fromSelect = document.getElementById("from-coin");
        const toSelect = document.getElementById("to-coin");
        converterCoins.forEach((coin) => {
          const opt = document.createElement("option");
          opt.value = coin;
          opt.textContent = coin
            .replace(/-/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
          fromSelect.appendChild(opt.cloneNode(true));
          toSelect.appendChild(opt);
        });
      }

      async function convertCurrency() {
        const amount = document.getElementById("amount").value;
        const from = document.getElementById("from-coin").value;
        const to = document.getElementById("to-coin").value;
        if (!amount || !from || !to) return;
        const res = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${from}&vs_currencies=${to}`
        );
        const data = await res.json();
        const rate = data[from][to];
        document.getElementById(
          "conversion-result"
        ).textContent = `${amount} ${from.toUpperCase()} = ${(
          amount * rate
        ).toLocaleString()} ${to.toUpperCase()}`;
      }

      async function loadNews() {
        const feed = document.getElementById("news-feed");
        try {
          const res = await fetch(
            "https://api.rss2json.com/v1/api.json?rss_url=https://www.coindesk.com/arc/outboundfeeds/rss/"
          );
          const data = await res.json();
          feed.innerHTML = "";
          data.items.slice(0, 5).forEach((item) => {
            const li = document.createElement("li");
            li.innerHTML = `<a href="${item.link}" target="_blank" class="hover:underline">${item.title}</a>`;
            li.classList.add("fade-in");
            feed.appendChild(li);
          });
        } catch (e) {
          feed.innerHTML = '<li class="text-red-400">Failed to load news.</li>';
        }
      }

      loadConverterOptions();
      fetchCryptoPrices();
      setInterval(fetchCryptoPrices, 30000);
      loadNews();
      setInterval(loadNews, 120000);