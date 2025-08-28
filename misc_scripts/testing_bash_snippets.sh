#create test report dir
npx tsc tests/loadtests/prices_test_load.ts --outDir dist 
#run the test
k6 run dist/prices_test_load.js 

#for tests/loadtests/prices_stress_test.ts -- from root
npx tsc ./tests/loadtests/prices_stress_test.ts --outDir dist 
k6 run ./dist/prices_stress_test.js 

npm install --save-dev eslint prettier eslint-config-prettier eslint-plugin-prettier @types/k6


