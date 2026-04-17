import re


KNOWN_DRUGS = {
    "paracetamol",
    "acetaminophen",
    "ibuprofen",
    "amoxicillin",
    "aspirin",
    "warfarin",
    "metformin",
    "atorvastatin",
    "omeprazole",
    "azithromycin",
    "clopidogrel",
    "insulin",
}


def extract_drugs(text):
    lowered_text = text.lower()
    found_drugs = []

    for drug in KNOWN_DRUGS:
        if re.search(rf"\b{re.escape(drug)}\b", lowered_text):
            found_drugs.append(drug.title())

    token_candidates = re.findall(r"\b[A-Z][a-zA-Z]{3,}\b", text)
    for token in token_candidates:
        normalized = token.title()
        if normalized not in found_drugs and normalized.lower() in KNOWN_DRUGS:
            found_drugs.append(normalized)

    return sorted(set(found_drugs))
