import http from 'k6/http';
import { sleep } from 'k6';
import { check } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 1 },
    { duration: '30s', target: 5 },
    { duration: '30s', target: 10 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    'http_req_duration': ['p(95)<2000'],
  },
};

export default function () {
  const start = Date.now();

  const res = http.get('http://localhost:3000/aeronaves');

  const processingTime = Date.now() - start;

  console.log(`URL: ${res.url}`);
  console.log(`Status: ${res.status}`);
  console.log(`Latency (waiting): ${res.timings.waiting} ms`);
  console.log(`Response Time (duration): ${res.timings.duration} ms`);
  console.log(`Processing Time (measured locally): ${processingTime} ms`);

  check(res, {
    'status 200': (r) => r.status === 200,
  });

  sleep(1);
}
