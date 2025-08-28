"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.options = void 0;
exports.default = default_1;
var http_1 = require("k6/http");
var k6_1 = require("k6");
exports.options = {
    stages: [
        { duration: "30s", target: 20 }, // warm up → 20 users
        { duration: "30s", target: 50 }, // ramp to 50 users
        { duration: "30s", target: 100 }, // ramp to 100 users
        { duration: "30s", target: 200 }, // ramp to 200 users
        { duration: "30s", target: 0 }, // cool down → 0 users
    ],
    thresholds: {
        http_req_failed: ["rate<0.02"], // <2% requests should fail
        http_req_duration: ["p(95)<1000"], // 95% requests <1s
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
}
