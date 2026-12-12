# Prime numbers: a 3D tour

An interactive, plain-language tour of the prime numbers, built with three.js. It starts with what a prime is and ends at the most famous unsolved problem about them, the Riemann hypothesis. No maths background is needed.

![The zeros of the zeta function lined up on the critical line](screenshot.png)

## Running it

Open `index.html` in a browser. There is nothing to build or install.

An internet connection is needed, because three.js is loaded from a CDN.

## What is in it

The tour has 11 chapters split into 38 short pages. Each page has a few paragraphs of text and a 3D scene, and many scenes have sliders or buttons.

| # | Chapter | What you can do |
|---|---|---|
| 1 | What primes are | Arrange pebbles into rectangles, take numbers apart into prime blocks, run a sieve step by step |
| 2 | Patterns and surprises | See twin primes and gaps, explore the prime spiral, watch primes thin out |
| 3 | Primes at work | See why secret codes rely on primes, write even numbers as sums of two primes |
| 4 | Counting the primes | Follow the prime staircase and the straight line it tracks |
| 5 | A machine made of primes | Play with the long addition behind the zeta function and move a marker around its map |
| 6 | Filling in the map | Watch the surface extend across the whole plane |
| 7 | The zeros | Look at the places where the surface touches the floor |
| 8 | The Riemann hypothesis | Fly along the line that every known zero sits on |
| 9 | Walking along the line | Trace the zeta function along a path, on and off the centre line |
| 10 | The music of the primes | Rebuild the prime staircase out of waves, one per zero |
| 11 | Where things stand | Read what is known and why the problem is hard |

## Getting around

- **Next** and **Back**, or the left and right arrow keys, move one page at a time.
- The numbered pills jump between pages in a chapter, and the dots jump between chapters.
- Drag to orbit the scene, scroll to zoom, and right-drag to pan.
- Each page has its own address, for example `index.html#8.2` for chapter 8, page 2.

## How it works

Nothing on screen is pre-rendered. `zeta.js` computes the Riemann zeta function for complex inputs in the browser and finds the first 100 zeros on the critical line when the page loads. The surface, the curves and the wave reconstruction of the prime staircase are all drawn from those values.

## Files

- `index.html`: the app, including all text, scenes and controls
- `zeta.js`: the zeta function and zero finder
- `screenshot.png`: the image above
