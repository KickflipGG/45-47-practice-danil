import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../hooks/useCart";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";

export function meta() {
  return [{ title: "Оформление заказа | Вкусный Уголок" }];
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, totalAmount, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("cash");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-amber-600 mb-4">Корзина пуста</h1>
        <Link to="/menu" className="text-amber-600 hover:underline">
          Вернуться в меню
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      alert("Заполните имя и телефон");
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsModalOpen(true);
    }, 2000);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    clearCart();
    navigate("/");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-amber-600 mb-8">Оформление заказа</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <form onSubmit={handleSubmit} className="flex-1 space-y-6">
          <div>
            <label className="block text-stone-700 font-medium mb-2">Ваше имя *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-stone-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Иван Иванов"
              required
            />
          </div>

          <div>
            <label className="block text-stone-700 font-medium mb-2">Телефон *</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-stone-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="+7 (999) 123-45-67"
              required
            />
          </div>

          <div>
            <label className="block text-stone-700 font-medium mb-2">Комментарий к заказу</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full border border-stone-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
              rows={3}
              placeholder="Пожелания, аллергии..."
            />
          </div>

          <div>
            <label className="block text-stone-700 font-medium mb-2">Способ оплаты</label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                  className="accent-amber-600"
                />
                <span>Картой онлайн</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={() => setPaymentMethod("cash")}
                  className="accent-amber-600"
                />
                <span>Наличными при получении</span>
              </label>
            </div>
          </div>

          <div className="bg-stone-100 rounded-2xl p-5">
            <h3 className="font-bold text-stone-800 mb-3">Ваш заказ:</h3>
            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.menuItem.id} className="flex justify-between text-stone-600 text-sm">
                  <span>
                    {item.menuItem.name} × {item.quantity}
                  </span>
                  <span>{item.menuItem.price * item.quantity} ₽</span>
                </div>
              ))}
            </div>
            <div className="border-t border-stone-300 mt-3 pt-3 flex justify-between font-bold text-lg">
              <span>Итого:</span>
              <span className="text-amber-600">{totalAmount} ₽</span>
            </div>
          </div>

          <Button type="submit" disabled={isProcessing} className="w-full py-4 text-lg">
            {isProcessing ? "Обработка платежа..." : "Оплатить заказ"}
          </Button>
        </form>

        <Modal isOpen={isModalOpen} onClose={handleCloseModal} title="Заказ оформлен!">
          <div className="text-center py-4">
            <p className="text-lg text-stone-700 mb-2">Спасибо, {name}!</p>
            <p className="text-stone-500 mb-6">
              Ваш заказ на сумму {totalAmount} ₽ принят. Мы свяжемся с вами по телефону {phone}.
            </p>
            <Button onClick={handleCloseModal} className="w-full">
              На главную
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
}