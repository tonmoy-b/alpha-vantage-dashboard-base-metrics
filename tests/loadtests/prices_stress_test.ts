import http from "k6/http";
import { check } from "k6";

export const options = {
  stages: [
    { duration: "30s", target: 20 },   // warm up → 20 users
    { duration: "30s", target: 50 },   // ramp to 50 users
    { duration: "30s", target: 100 },  // ramp to 100 users
    { duration: "30s", target: 200 },  // ramp to 200 users
    { duration: "30s", target: 0 },    // cool down → 0 users
  ],
  thresholds: {
    http_req_failed: ["rate<0.02"],      // <2% requests should fail
    http_req_duration: ["p(95)<1000"],  // 95% requests <1s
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
}
