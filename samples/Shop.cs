using System.Linq;

namespace Shop;

public record Item(string Name, decimal Price);

public class Cart
{
    private readonly List<Item> _items = new();
    // Adds up every price.
    public decimal Total => _items.Sum(i => i.Price) * 1.18m;
    public void Add(Item item) { if (item is null) return; _items.Add(item); }
}
