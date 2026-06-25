# Temperature Converter Web App

A beginner-friendly temperature converter web application that converts between Celsius, Fahrenheit, and Kelvin with validation, formatted output, and conversion history.

## Algorithm Explanation

1. Read the temperature value from the user.
2. Read the selected input unit from the dropdown menu.
3. Validate the temperature value:
   - Reject empty input.
   - Reject non-numeric values.
   - Reject negative Kelvin values.
4. Use conversion formulas based on the selected unit.
5. Display the converted values with 2 decimal places.
6. Add each successful conversion to a reusable history list.

## Flowchart

```mermaid
flowchart TD
  A[Start] --> B[User enters temperature]
  B --> C[User selects unit]
  C --> D[Validate input]
  D -->|Invalid| E[Show error message]
  D -->|Valid| F[Perform conversion]
  F --> G[Display converted results]
  G --> H[Record history entry]
  H --> I[User can clear or download history]
  I --> A
```

## Time Complexity

- The conversion logic runs in constant time: `O(1)`.
- Updating the history list is `O(n)` in the number of history entries due to rendering, but each conversion is still simple and fast.

## Space Complexity

- The app stores a small history array of conversion strings. Space usage is `O(n)` where `n` is the number of saved conversions.
- The page also uses constant additional memory for form state and displayed results.

## Sample Input / Output

- Input: `25`, Unit: `Celsius`
- Output:
  - Celsius: `25.00 °C`
  - Fahrenheit: `77.00 °F`
  - Kelvin: `298.15 K`

## Test Cases

- `0°C` → `32.00 °F`, `273.15 K`
- `100°C` → `212.00 °F`, `373.15 K`
- `-40°C` → `-40.00 °F`, `233.15 K`
- `32°F` → `0.00 °C`, `273.15 K`
- `212°F` → `100.00 °C`, `373.15 K`
- `0K` → `-273.15 °C`, `-459.67 °F`
- `273.15K` → `0.00 °C`, `32.00 °F`
- Invalid text input such as `abc`
- Negative Kelvin such as `-5` with unit `Kelvin`
- Decimal values such as `37.5°C`

## Possible Future Improvements

- Add a graphical interface with a richer design and animations.
- Add keyboard support for Enter key conversion.
- Save history automatically to local storage so users can return later.
- Add unit tests using a JavaScript test framework such as Jest.
- Provide a dark mode and improved accessibility features.
