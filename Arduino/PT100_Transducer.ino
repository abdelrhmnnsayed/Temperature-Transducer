/*
  PT100 Temperature Transducer - Arduino starter sketch

  IMPORTANT:
  - This sketch expects a CONDITIONED analog voltage on A0.
  - Never connect the raw PT100 directly to A0.
  - The example assumes a 5 V ADC reference and 10-bit ADC (0..1023).
  - The ideal linear mapping below is a placeholder for the target transfer
    function: 0 V -> 0 C and 5 V -> 200 C.
  - Calibrate and update the mapping for the actual hardware before use.
*/

const int SENSOR_PIN = A0;
const float ADC_REFERENCE_V = 5.0;
const int ADC_MAX_COUNT = 1023;
const float OUTPUT_MIN_V = 0.0;
const float OUTPUT_MAX_V = 5.0;
const float TEMP_MIN_C = 0.0;
const float TEMP_MAX_C = 200.0;

void setup() {
  Serial.begin(9600);
  Serial.println("PT100 Temperature Transducer");
  Serial.println("Prototype mapping: conditioned 0-5 V -> 0-200 C");
}

void loop() {
  int raw = analogRead(SENSOR_PIN);
  float voltage = raw * (ADC_REFERENCE_V / ADC_MAX_COUNT);

  // Clamp to the declared design range for the prototype display.
  float limitedVoltage = voltage;
  if (limitedVoltage < OUTPUT_MIN_V) limitedVoltage = OUTPUT_MIN_V;
  if (limitedVoltage > OUTPUT_MAX_V) limitedVoltage = OUTPUT_MAX_V;

  float temperatureC =
      TEMP_MIN_C +
      (limitedVoltage - OUTPUT_MIN_V) *
      (TEMP_MAX_C - TEMP_MIN_C) /
      (OUTPUT_MAX_V - OUTPUT_MIN_V);

  const char* status = "NORMAL";
  if (voltage < OUTPUT_MIN_V || voltage > OUTPUT_MAX_V) {
    status = "OUT_OF_RANGE";
  }

  Serial.print("ADC: ");
  Serial.print(raw);
  Serial.print(" / ");
  Serial.print(ADC_MAX_COUNT);
  Serial.print(" | Voltage: ");
  Serial.print(voltage, 3);
  Serial.print(" V | Estimated temperature: ");
  Serial.print(temperatureC, 1);
  Serial.print(" C | Status: ");
  Serial.println(status);

  delay(500);
}
