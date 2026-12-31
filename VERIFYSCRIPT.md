# Checking scalar math

Use Node 26 and the pnpm version in package.json.

✓ Lockfile passes supply-chain policies
· Lockfile is up to date, resolution step is skipped

Done in 46ms using pnpm v12.31.0
✓ clamp
1 precondition, 4 postconditions, 0 return refinements, built-in checks passed, number defaults to float64
✓ saturate
1 precondition, 4 postconditions, 0 return refinements, built-in checks passed, number defaults to float64
✓ lerp
2 preconditions, 2 postconditions, 0 return refinements, built-in checks passed, number defaults to float64
✓ delta
1 precondition, 2 postconditions, 0 return refinements, built-in checks passed, number defaults to float64
✓ degToRad
1 precondition, 5 postconditions, 0 return refinements, built-in checks passed, number defaults to float64
✓ radToDeg
1 precondition, 5 postconditions, 0 return refinements, built-in checks passed, number defaults to float64
✓ equalsTolerance
1 precondition, 1 postcondition, 0 return refinements, built-in checks passed, number defaults to float64
✓ equalsAutoTolerance
1 precondition, 3 postconditions, 0 return refinements, built-in checks passed, number defaults to float64
8 verified, 0 diagnostics
7 functions have no contract and were not checked (--all checks them too)
✔ clamping projects onto the requested interval (1.141125ms)
✔ strict and scale-dependent tolerances agree with their boundaries (0.926417ms)
✔ angles round-trip within floating-point precision (0.387167ms)
✔ decimal lists round-trip without exponent notation (7.682125ms)
✔ interpolation endpoints, distance and saturation (1.947625ms)
✔ whole-number periods wrap negative and positive offsets (0.632292ms)
✔ adjacent powers of two bracket a positive integer (0.611125ms)
ℹ tests 7
ℹ suites 0
ℹ pass 7
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 195.183416

VerifyScript checks contracts on 8 functions. They cover clamping to an ordered interval, strict and scale-dependent comparisons, and the sign and reference values of angle conversions. They also check saturation, interpolation endpoints and when the absolute difference is zero. The preconditions in the source specify the input domain for each guarantee.

The Node tests use VerifyScript to generate 5,000 inputs per property, including decimal lists that round-trip without exponent notation. These samples complement the proofs. CI runs both checks on pull requests.
