fetch("airblue.json")
  .then(res => res.json())
  .then(data => {
    const itineraries =
      data["soap:Envelope"]["soap:Body"]["AirLowFareSearchResponse"]["AirLowFareSearchResult"]["PricedItineraries"]["PricedItinerary"];

    const container = document.getElementById("flights");

    itineraries.forEach((item, index) => {
      const flight = item["AirItinerary"]["OriginDestinationOptions"]["OriginDestinationOption"]["FlightSegment"];
      const fare = item["AirItineraryPricingInfo"]["ItinTotalFare"]["TotalFare"];

      const fareInfos =
        item["AirItineraryPricingInfo"]["PTC_FareBreakdowns"]["PTC_FareBreakdown"]["FareInfo"];
      let penalties = null;
      if (fareInfos && fareInfos[1]?.RuleInfo?.ChargesRules) {
        penalties = fareInfos[1].RuleInfo.ChargesRules;
      }

      const card = document.createElement("div");
      card.className = "flight-card";

      card.innerHTML = `
        <div class="flight-info">
          <span><strong>Flight:</strong> ${flight.FlightNumber} (${flight.MarketingAirline.Code})</span>
          <span><strong>Route:</strong> ${flight.DepartureAirport.LocationCode} → ${flight.ArrivalAirport.LocationCode}</span>
          <span><strong>Departure:</strong> ${flight.DepartureDateTime.replace("T", " ")}</span>
          <span><strong>Arrival:</strong> ${flight.ArrivalDateTime.replace("T", " ")}</span>
        </div>
        <div class="price">PKR ${fare.Amount}</div>
        <button id="btn-${index}">View Penalties</button>
        <div class="penalty-box" id="penalty-${index}"></div>
      `;

      container.appendChild(card);

      const btn = document.getElementById(`btn-${index}`);
      const penaltyBox = document.getElementById(`penalty-${index}`);

      btn.addEventListener("click", () => {
        if (penaltyBox.style.display === "block") {
          penaltyBox.style.display = "none";
          btn.textContent = "View Penalties";
          return;
        }

        if (penalties) {
          const changes = penalties.VoluntaryChanges.Penalty.map(
            p => `<li>${p.HoursBeforeDeparture}: PKR ${p.Amount}</li>`
          ).join("");
          const refunds = penalties.VoluntaryRefunds.Penalty.map(
            p => `<li>${p.HoursBeforeDeparture}: PKR ${p.Amount}</li>`
          ).join("");

          penaltyBox.innerHTML = `
            <h4>Change Penalties</h4>
            <ul>${changes}</ul>
            <h4>Refund Penalties</h4>
            <ul>${refunds}</ul>
          `;
        } else {
          penaltyBox.innerHTML = "<p>No penalty information available.</p>";
        }

        penaltyBox.style.display = "block";
        btn.textContent = "Hide Penalties";
      });
    });
  })
  .catch(err => {
    console.error("Error loading JSON:", err);
    document.getElementById("flights").innerText = "Failed to load flight data.";
  });
