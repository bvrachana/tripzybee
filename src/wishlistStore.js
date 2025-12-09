import { useState, useEffect } from "react";

let wishlistItems = [];
let listeners = [];

const subscribe = (listener) => {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
};

const notify = () => {
  // Always notify with a NEW array reference
  const newWishlist = [...wishlistItems];
  listeners.forEach((listener) => listener(newWishlist));
};

export const toggleWishlist = (trip) => {
  const exists = wishlistItems.some((item) => item.id === trip.id);
  if (exists) {
    wishlistItems = wishlistItems.filter((item) => item.id !== trip.id);
  } else {
    wishlistItems = [...wishlistItems, trip]; // create NEW array
  }
  notify();
};

export const useWishlist = () => {
  const [items, setItems] = useState([...wishlistItems]); // initial copy
  useEffect(() => {
    const unsubscribe = subscribe(setItems);
    setItems([...wishlistItems]); // make sure initial state is a new array
    return unsubscribe;
  }, []);
  return items;
};
