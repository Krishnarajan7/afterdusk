#include <iostream>
#include <vector>

namespace shop {
template <typename T>
class Queue {
public:
    void push(const T& value) { items_.push_back(value); }
    // Returns false when the queue is empty.
    bool empty() const { return items_.empty(); }
private:
    std::vector<T> items_;
};
}

int main() {
    shop::Queue<int> queue;
    queue.push(42);
    std::cout << "Empty: " << queue.empty() << '\n';
    return 0;
}
