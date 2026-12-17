% PT100 temperature transducer - ideal model
% Sensor model: IEC 60751 Callendar-Van Dusen approximation for T >= 0 C.
% Target output model: ideal linear 0-5 V for 0-200 C.
% This does NOT simulate the real op-amp circuit's limits or errors.

clear; clc; close all;

T = linspace(0, 200, 401);  % temperature in deg C
R0 = 100;                   % PT100 resistance at 0 deg C (ohms)
A = 3.9083e-3;
B = -5.775e-7;

R = R0 .* (1 + A .* T + B .* T.^2);
Vtarget = 5 .* (T ./ 200);
Tindicated = Vtarget .* (200 ./ 5);
errorC = Tindicated - T;

figure('Name', 'PT100 resistance curve');
plot(T, R, 'LineWidth', 2);
grid on;
xlabel('Temperature (deg C)');
ylabel('Resistance (ohm)');
title('PT100 resistance vs temperature');

figure('Name', 'Target transmitter output');
plot(T, Vtarget, 'LineWidth', 2);
grid on;
xlabel('Temperature (deg C)');
ylabel('Target output voltage (V)');
title('Ideal target transfer function: 0-200 C -> 0-5 V');

figure('Name', 'Ideal calibration check');
plot(T, Tindicated, 'LineWidth', 2);
hold on;
plot(T, T, '--', 'LineWidth', 1.5);
grid on;
xlabel('True temperature (deg C)');
ylabel('Indicated temperature (deg C)');
title('Ideal indicated temperature vs true temperature');
legend('Model output', 'Ideal reference', 'Location', 'northwest');

figure('Name', 'Ideal mapping error');
plot(T, errorC, 'LineWidth', 2);
grid on;
xlabel('Temperature (deg C)');
ylabel('Error (deg C)');
title('Ideal mapping error (zero by construction)');

% Print useful checkpoints
checkT = [0 50 100 150 200];
checkR = R0 .* (1 + A .* checkT + B .* checkT.^2);
checkV = 5 .* checkT ./ 200;
results = table(checkT(:), checkR(:), checkV(:), ...
    'VariableNames', {'Temperature_C', 'PT100_Resistance_Ohm', 'TargetVoltage_V'});
disp(results);
