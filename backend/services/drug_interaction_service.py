import itertools

import requests


MOCK_INTERACTIONS = {
    tuple(sorted(["Ibuprofen", "Warfarin"])): {
        "severity": "high",
        "description": "This combination may increase bleeding risk and should be clinically reviewed.",
    },
    tuple(sorted(["Aspirin", "Warfarin"])): {
        "severity": "high",
        "description": "Concurrent use can significantly increase anticoagulant effect and bleeding risk.",
    },
    tuple(sorted(["Ibuprofen", "Aspirin"])): {
        "severity": "moderate",
        "description": "NSAID combination can raise gastrointestinal irritation and bleeding risk.",
    },
    tuple(sorted(["Amoxicillin", "Metformin"])): {
        "severity": "low",
        "description": "Monitor tolerance; no major direct interaction is typically expected.",
    },
}


class DrugInteractionService:
    def __init__(self, config):
        self.mode = config["DRUG_API_MODE"]
        self.api_key = config["DRUGBANK_API_KEY"]

    def check_interactions(self, drugs):
        if len(drugs) < 2:
            return []

        if self.mode == "drugbank" and self.api_key:
            try:
                interactions = self._fetch_from_drugbank(drugs)
                if interactions:
                    return interactions
            except Exception:
                pass

        return self._mock_interactions(drugs)

    def _mock_interactions(self, drugs):
        interactions = []
        for pair in itertools.combinations(sorted(set(drugs)), 2):
            lookup = tuple(sorted(pair))
            if lookup in MOCK_INTERACTIONS:
                payload = MOCK_INTERACTIONS[lookup]
                interactions.append(
                    {
                        "drug_a": lookup[0],
                        "drug_b": lookup[1],
                        "severity": payload["severity"],
                        "description": payload["description"],
                        "source": "mock",
                    }
                )
        return interactions

    def _fetch_from_drugbank(self, drugs):
        interactions = []
        for pair in itertools.combinations(sorted(set(drugs)), 2):
            response = requests.post(
                "https://api.drugbank.com/v1/interactions/check",
                headers={
                    "Authorization": f"Bearer {self.api_key}",
                    "Content-Type": "application/json",
                },
                json={"drug_a": pair[0], "drug_b": pair[1]},
                timeout=10,
            )
            response.raise_for_status()
            data = response.json()
            if data.get("interaction"):
                interactions.append(
                    {
                        "drug_a": pair[0],
                        "drug_b": pair[1],
                        "severity": data["interaction"].get("severity", "unknown"),
                        "description": data["interaction"].get("description", "Interaction data received."),
                        "source": "drugbank",
                    }
                )
        return interactions
