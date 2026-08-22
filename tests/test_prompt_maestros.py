import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "data" / "prompt_catalog.json"
RUN_SCHEMA = ROOT / "schemas" / "prompt-run.schema.json"
RUN_EXAMPLE = ROOT / "runs" / "museo-vivo-arte-v0.1.json"
MASTER = ROOT / "prompts" / "master" / "vision-a-sistema.md"
MUSEUM = ROOT / "prompts" / "master" / "museo-vivo.md"
META = ROOT / "prompts" / "meta" / "sintetizar-historial.md"
INDEX = ROOT / "index.html"
APP = ROOT / "assets" / "app.js"


class PromptMaestrosContractTests(unittest.TestCase):
    def test_catalog_paths_exist(self):
        catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
        self.assertGreaterEqual(len(catalog), 8)
        ids = set()
        for item in catalog:
            self.assertNotIn(item["id"], ids)
            ids.add(item["id"])
            self.assertTrue((ROOT / item["path"]).exists(), item["path"])
            self.assertTrue(item["question"].strip())
            self.assertGreaterEqual(len(item["tags"]), 2)

    def test_master_prompt_closes_the_loop(self):
        text = MASTER.read_text(encoding="utf-8")
        for concept in (
            "VISIÓN → CONTRATO → CONSTRUCCIÓN → EVIDENCIA → EVALUACIÓN → PROMOCIÓN → APRENDIZAJE",
            "CHAMPION / CHALLENGER",
            "DEFINITION OF DONE",
            "DEMUESTRA LA MEJORA",
            "DISCIPLINA EPISTEMOLÓGICA",
        ):
            self.assertIn(concept, text)

    def test_living_museum_preserves_core_invariants(self):
        text = MUSEUM.read_text(encoding="utf-8")
        for phrase in (
            "Interacción significativa > animación decorativa",
            "Signature exhibits",
            "Curador Polímata",
            "CLOSED LOOP",
        ):
            self.assertIn(phrase, text)

    def test_meta_prompt_distinguishes_decision_types(self):
        text = META.read_text(encoding="utf-8")
        for label in ("INVARIANTE", "ADAPTADOR", "IMPLEMENTACIÓN", "DESCARTADO", "HIPÓTESIS"):
            self.assertIn(label, text)

    def test_run_contract_example_has_closed_loop_fields(self):
        schema = json.loads(RUN_SCHEMA.read_text(encoding="utf-8"))
        run = json.loads(RUN_EXAMPLE.read_text(encoding="utf-8"))
        for required in schema["required"]:
            self.assertIn(required, run)
        self.assertIn(run["promotion"]["decision"], {"promote", "reject", "hold"})
        for value in run["rubric"].values():
            self.assertGreaterEqual(value, 0)
            self.assertLessEqual(value, 4)
        self.assertTrue(run["next_hypothesis"].strip())

    def test_atelier_is_data_driven_and_accessible(self):
        html = INDEX.read_text(encoding="utf-8")
        js = APP.read_text(encoding="utf-8")
        self.assertIn('class="skip-link"', html)
        self.assertIn('id="reader"', html)
        self.assertIn('aria-live="polite"', html)
        self.assertIn('data/prompt_catalog.json', js)
        self.assertIn('fetch(CATALOG_URL)', js)
        self.assertIn('prefers-reduced-motion', (ROOT / "assets" / "styles.css").read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
