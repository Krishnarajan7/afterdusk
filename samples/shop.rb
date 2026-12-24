class Shop
  attr_reader :name
  # Greets a customer
  def greet(who = "you")
    puts "Hi #{who}" if @name && who != nil
    :done
  end
end
