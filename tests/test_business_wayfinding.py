import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "data" / "prompt_catalog.json"
ROUTES = ROOT / "data" / "business_paths.json"
SOURCES = ROOT / "data" / "business_sources.json"
INDEX = ROOT / "index.html"
APP = ROOT / "assets" / "app.js"

class BusinessWayfindingContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
        cls.routes = json.loads(ROUTES.read_text(encoding="utf-8"))
        cls.sources = json.loads(SOURCES.read_text(encoding="utf-8"))
        cls.business = [item for item in cls.catalog if str(item["type"]).startswith("Negocios")]

    def test_business_library_is_abundant_and_paths_exist(self):
        self.assertGreaterEqual(len(self.business), 12)
        ids = {item["id"] for item in self.business}
        self.assertEqual(len(ids), len(self.business))
        topics = {item.get("topic") for item in self.business}
        for expected in {"Emprendimiento", "Marketing", "Inteligencia", "Producto", "Tecnología", "Data & IA"}: self.assertIn(expected, topics)
        for item in self.business:
            self.assertTrue((ROOT / item["path"]).exists(), item["path"])
            self.assertTrue(item.get("stage")); self.assertTrue(item.get("level"))

    def test_routes_form_valid_prompt_sequences_with_gates(self):
        business_ids = {item["id"] for item in self.business}
        self.assertGreaterEqual(len(self.routes), 7)
        for route in self.routes:
            self.assertGreaterEqual(len(route["prompts"]), 3); self.assertLessEqual(len(route["prompts"]), 5)
            self.assertTrue(route["checkpoint"].strip()); self.assertTrue(route["outcome"].strip())
            for prompt_id in route["prompts"]: self.assertIn(prompt_id, business_ids)

    def test_sources_have_provenance_and_https_urls(self):
        self.assertGreaterEqual(len(self.sources), 20)
        kinds = {source["kind"] for source in self.sources}
        self.assertTrue(any("Libro" in kind for kind in kinds)); self.assertTrue(any("Research" in kind for kind in kinds)); self.assertTrue(any("oficial" in kind.lower() for kind in kinds))
        for source in self.sources:
            self.assertTrue(source["url"].startswith("https://")); self.assertTrue(source["signal"].strip()); self.assertTrue(source["why"].strip()); self.assertGreaterEqual(len(source["prompts"]), 1)

    def test_every_business_prompt_closes_the_loop_and_refs_known_sources(self):
        source_ids = {source["id"] for source in self.sources}
        for item in self.business:
            text = (ROOT / item["path"]).read_text(encoding="utf-8")
            self.assertIn("CONTEXTO → HIPÓTESIS → ARTEFACTO → EVIDENCIA → DECISIÓN → SIGUIENTE CICLO", text)
            self.assertIn("Definition of Done", text); self.assertIn("Próximo prompt recomendado", text)
            refs = set(re.findall(r"- `([^`]+)`", text.split("## Fuentes sugeridas del canon", 1)[1].split("## Definition of Done", 1)[0]))
            self.assertTrue(refs); self.assertTrue(refs.issubset(source_ids), (item["id"], refs - source_ids))

    def test_frontend_exposes_signage_business_and_sources(self):
        html = INDEX.read_text(encoding="utf-8"); js = APP.read_text(encoding="utf-8")
        for section_id in ("senaletica", "negocios", "biblioteca", "fuentes", "ciclo"): self.assertIn(f'id="{section_id}"', html)
        for data_file in ("data/business_paths.json", "data/business_sources.json", "data/prompt_catalog.json"): self.assertIn(data_file, js)
        for renderer in ("renderRoutes", "renderRouteDetail", "renderBusinessCatalog", "renderSources"): self.assertIn(renderer, js)
        self.assertIn('aria-live="polite"', html)

    def test_deployment_config_remains_static_and_vercel_ready(self):
        vercel = json.loads((ROOT / "vercel.json").read_text(encoding="utf-8"))
        self.assertTrue(vercel.get("cleanUrls")); self.assertIn("headers", vercel); self.assertFalse((ROOT / "package.json").exists(), "MVP should not require a framework/build step")

if __name__ == "__main__": unittest.main()
