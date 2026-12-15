.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara817 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara817 demo

grafico:
	./bin/ara817 grafico assets/grafico.svg

serve:
	./bin/ara817 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara817 grafico /tmp/ara817-grafico-check.svg
	diff assets/grafico.svg /tmp/ara817-grafico-check.svg
	./bin/ara817 demo > /dev/null

clean:
	rm -rf node_modules dist
