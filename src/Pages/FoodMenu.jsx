import React, { useEffect, useState } from "react";
import "./FoodMenu.css";
import { useParams } from "react-router-dom";
import Firebase from "../Firebase";

function FoodMenu() {
  const [menus, setMenus] = useState({});
  const [data, setdata] = useState({});
  const [categories, setcategories] = useState([]);
  const { id } = useParams();

  useEffect(function() {
    Firebase.child("menus").child(id).on("value", function(snap) {
      if (snap.val()) {
        setMenus(snap.val());
        setdata(snap.val());
      } else {
        setMenus({});
        setdata({});
      }
    });
  }, [id]);

  useEffect(function() {
    if (Object.keys(data).length > 0) {
      const array = Object.keys(data).map(function(key) {
        return data[key].category;
      });
      const obj = new Set(array);
      setcategories([...obj]);
    }
  }, [data]);

  function filter(category) {
    Firebase.child("menus")
      .child(id)
      .orderByChild("category")
      .equalTo(category)
      .once("value", function(snap) {
        if (snap.val()) {
          setMenus(snap.val());
        } else {
          setMenus({});
        }
      });
  }

  function all() {
    setMenus(data);
  }

  return (
    <div className="foodmenu-container">
      <h2 className="page-title">Food Menu</h2>
      <div className="category-buttons">
        {/* Fixed: Changed className to use string literal */}
        <button className="category-btn" onClick={all}>
          All
        </button>
        {categories.map(function(category, index) {
          return (
            <button
              key={index}
              onClick={() => filter(category)}
              className="category-btn" // Fixed: Changed className to use string literal
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Menu Items */}
      <div className="menu-list">
        {Object.keys(menus).map(function(key, index) {
          return (
            <div key={index} className="menu-card">
              <img
                src={menus[key].image}
                alt={menus[key].name}
                className="menu-img"
              />
              <h3>{menus[key].name}</h3>
              <p>
                <b>Category:</b> {menus[key].category}
              </p>
              <p>
                <b>Price:</b> ₹ {menus[key].price}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default FoodMenu;