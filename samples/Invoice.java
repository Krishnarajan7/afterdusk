package com.shop.billing;

import java.util.List;

/** One invoice. */
public class Invoice implements Payable {
    private static final double TAX = 0.18;
    private final List<Item> items;

    public Invoice(List<Item> items) {
        this.items = items;
    }

    @Override
    public double total() {
        double sum = 0;
        for (Item item : items) {
            sum += item.price() * (1 + TAX);
        }
        return sum > 0 ? sum : 0.0;
    }
}
