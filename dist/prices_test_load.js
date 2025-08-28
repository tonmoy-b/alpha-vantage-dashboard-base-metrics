"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.options = void 0;
exports.default = default_1;
var http_1 = require("k6/http");
var k6_1 = require("k6");
exports.options = {
    vus: 50, // number of virtual users running tests 
    duration: "30s", // total duration of each test
    thresholds: {
        http_req_failed: ["rate<0.01"], // <1% errors
        http_req_duration: ["p(95)<500"], // 95% requests <500ms
    },
};
function default_1() {
    var res = http_1.default.get("http://localhost:3000/api/prices");
    (0, k6_1.check)(res, {
        "status is 200": function (r) { return r.status === 200; },
        "valid JSON": function (r) {
            if (!r.body)
                return false;
            try {
                var data = JSON.parse(r.body);
                return Array.isArray(data) && data.length > 0;
            }
            catch (_a) {
                return false;
            }
        },
    });
    (0, k6_1.sleep)(1); // wait 1s per iteration
}
