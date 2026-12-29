## How fast will a mass on a spring oscillate?

Pull a mass a short distance from equilibrium and release it. Its natural frequency tells you how many complete cycles it makes each second. Enter the moving mass and spring constant to find that frequency. If you know the time for several cycles, divide by the cycle count to get the period. Choose mass or spring constant as the unknown and enter that period.

For a mass of **2 kg** and a spring constant of **200 N/m**, the angular frequency is `ω = √(k/m) = 10 rad/s`. Divide by `2π` to get **1.59155 Hz**. One complete cycle takes **0.628319 s**. A trip from one extreme to the other takes only half a cycle.

To check a spring in the lab, use a [stopwatch](../stopwatch/) to time ten complete cycles, from the first peak to the eleventh. If they take 6.28 s, select spring constant and enter a mass of 2 kg and a period of **0.628 s** (628 ms). The measured stiffness is `k = 4π²m/T² ≈ 200.2 N/m`. Include the hanger in the moving mass.

## Choosing a spring for a target frequency

For a target frequency `f` in hertz, use `k = m(2πf)²`. A 2 kg load at 2 Hz needs about 316 N/m, or 0.316 N/mm. Doubling the frequency at the same mass requires four times the stiffness. To find the mass instead, use `m = k/(2πf)²`. For a known period `T` in seconds, use `f = 1/T`.

## When does the model apply?

Use the total moving mass and the effective stiffness in the direction of motion. For a vertical linear spring, gravity shifts the equilibrium position without changing the frequency. You can estimate stiffness from force and deflection with the [Hooke’s law calculator](../hookes-law-calculator/).

The model assumes one independent motion, negligible spring mass and no damping. Damping can shift the measured frequency and the peak response to a driving force. Frequency alone cannot tell you how much load a spring can safely support. For a weight swinging on a string, use the [simple pendulum calculator](../simple-pendulum-calculator/).
