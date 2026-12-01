# API usage

Scoring stays in `examples/engines.ts`. Live data is one AtomicMarket sold-sales page.

```http
GET https://wax.api.atomicassets.io/atomicmarket/v1/sales?state=3&limit=100&order=desc&sort=updated&collection_name=pixeljourney
```

`limit` above 100 is refused. A custom origin must be `https` with no path or query. Only one known Atomic host is listed; type another if it fails.

This is not full hold-time truth. Docs: [AtomicAssets API](https://docs.wax.io/apis/atomic-api.htm).
