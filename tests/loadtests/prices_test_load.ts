import http from "k6/http";
import { check, sleep } from "k6";
import { AnyARecord } from "dns";

export const options = {
    vus: 50,               // number of virtual users running tests 
    duration: "30s",       // total duration of each test
    thresholds: {
        http_req_failed: ["rate<0.01"], // <1% errors
        http_req_duration: ["p(95)<500"], // 95% requests <500ms
    },
};

export default function () {
    const res = http.get("http://localhost:3000/api/prices");

    check(res, {
        "status is 200": (r) => r.status === 200,
        "valid JSON": (r) => {
            if (!r.body) return false;
            try {
                const data = JSON.parse(r.body as string);
                return Array.isArray(data) && data.length > 0;
            } catch {
                return false;
            }
        },
    });

    sleep(1); // wait 1s per iteration
}
