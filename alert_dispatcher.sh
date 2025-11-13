#!/bin/bash
# alert_dispatcher.sh

PROMETHEUS_URL="http://localhost:9090/api/v1/alerts"
LOG_FILE="./alert_logs.txt"

echo "Starting alert dispatcher..."
echo "Timestamp | Alert | Status | Severity" >> "$LOG_FILE"

while true; do
  response=$(curl -s $PROMETHEUS_URL)
  alerts=$(echo "$response" | jq -c '.data.alerts[]?')

  for alert in $alerts; do
    name=$(echo "$alert" | jq -r '.labels.alertname')
    status=$(echo "$alert" | jq -r '.state')
    severity=$(echo "$alert" | jq -r '.labels.severity')
    echo "$(date) | $name | $status | $severity" >> "$LOG_FILE"
  done

  sleep 10
done
