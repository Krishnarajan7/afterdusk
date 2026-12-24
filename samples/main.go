package main

import "fmt"

// Point is a place.
type Point struct{ X, Y int }

func (p *Point) Move(dx int) error {
	if dx < 0 { return fmt.Errorf("bad %d", dx) }
	p.X += dx
	return nil
}
