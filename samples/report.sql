-- Customers with late orders
SELECT c.name, COUNT(o.id) AS late_orders, SUM(o.total) AS amount
FROM customers c
JOIN orders o ON o.customer_id = c.id
WHERE o.status = 'late' AND o.created_at > '2026-01-01'
GROUP BY c.name
HAVING COUNT(o.id) >= 3
ORDER BY amount DESC
LIMIT 10;
