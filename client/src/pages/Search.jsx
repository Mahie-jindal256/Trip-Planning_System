import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PackageCard from "./PackageCard";

const Search = () => {
  const navigate = useNavigate();
  const [sideBarSearchData, setSideBarSearchData] = useState({
    searchTerm: "",
    offer: false,
    sort: "created_at",
    order: "desc",
    minPrice: "",
    maxPrice: "",
    accommodation: "",
    transportation: "",
    meals: "",
    days: "",
  });
  const [loading, setLoading] = useState(false);
  const [allPackages, setAllPackages] = useState([]);
  const [showMoreBtn, setShowMoreBtn] = useState(false);
  //   console.log(listings);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchTermFromUrl = urlParams.get("searchTerm");
    const offerFromUrl = urlParams.get("offer");
    const sortFromUrl = urlParams.get("sort");
    const orderFromUrl = urlParams.get("order");
    const minPriceFromUrl = urlParams.get("minPrice");
    const maxPriceFromUrl = urlParams.get("maxPrice");
    const accommodationFromUrl = urlParams.get("accommodation");
    const transportationFromUrl = urlParams.get("transportation");
    const mealsFromUrl = urlParams.get("meals");
    const daysFromUrl = urlParams.get("days");

    if (
      searchTermFromUrl ||
      offerFromUrl ||
      sortFromUrl ||
      orderFromUrl ||
      minPriceFromUrl ||
      maxPriceFromUrl ||
      accommodationFromUrl ||
      transportationFromUrl ||
      mealsFromUrl ||
      daysFromUrl
    ) {
      setSideBarSearchData({
        searchTerm: searchTermFromUrl || "",
        offer: offerFromUrl === "true" ? true : false,
        sort: sortFromUrl || "created_at",
        order: orderFromUrl || "desc",
        minPrice: minPriceFromUrl || "",
        maxPrice: maxPriceFromUrl || "",
        accommodation: accommodationFromUrl || "",
        transportation: transportationFromUrl || "",
        meals: mealsFromUrl || "",
        days: daysFromUrl || "",
      });
    }

    const fetchAllPackages = async () => {
      setLoading(true);
      setShowMoreBtn(false);
      try {
        const searchQuery = urlParams.toString();
        const res = await fetch(`/api/package/get-packages?${searchQuery}`);
        const data = await res.json();
        setLoading(false);
        setAllPackages(data?.packages);
        if (data?.packages?.length > 8) {
          setShowMoreBtn(true);
        } else {
          setShowMoreBtn(false);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchAllPackages();
  }, [location.search]);

  const handleChange = (e) => {
    const { id, value, checked, type } = e.target;

    if (id === "searchTerm") {
      setSideBarSearchData({ ...sideBarSearchData, searchTerm: value });
    } else if (id === "offer") {
      setSideBarSearchData({
        ...sideBarSearchData,
        offer: checked || checked === "true" ? true : false,
      });
    } else if (id === "sort_order") {
      const sort = value.split("_")[0] || "created_at";
      const order = value.split("_")[1] || "desc";
      setSideBarSearchData({ ...sideBarSearchData, sort, order });
    } else if (
      id === "minPrice" ||
      id === "maxPrice" ||
      id === "accommodation" ||
      id === "transportation" ||
      id === "meals" ||
      id === "days"
    ) {
      setSideBarSearchData({ ...sideBarSearchData, [id]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const urlParams = new URLSearchParams();
    if (sideBarSearchData.searchTerm)
      urlParams.set("searchTerm", sideBarSearchData.searchTerm);
    if (sideBarSearchData.offer) urlParams.set("offer", sideBarSearchData.offer);
    if (sideBarSearchData.sort) urlParams.set("sort", sideBarSearchData.sort);
    if (sideBarSearchData.order) urlParams.set("order", sideBarSearchData.order);
    if (sideBarSearchData.minPrice)
      urlParams.set("minPrice", sideBarSearchData.minPrice);
    if (sideBarSearchData.maxPrice)
      urlParams.set("maxPrice", sideBarSearchData.maxPrice);
    if (sideBarSearchData.accommodation)
      urlParams.set("accommodation", sideBarSearchData.accommodation);
    if (sideBarSearchData.transportation)
      urlParams.set("transportation", sideBarSearchData.transportation);
    if (sideBarSearchData.meals) urlParams.set("meals", sideBarSearchData.meals);
    if (sideBarSearchData.days) urlParams.set("days", sideBarSearchData.days);

    const searchQuery = urlParams.toString();
    navigate(`/search?${searchQuery}`);
  };

  const onShowMoreSClick = async () => {
    const numberOfPackages = allPackages.length;
    const startIndex = numberOfPackages;
    const urlParams = new URLSearchParams(location.search);
    urlParams.set("startIndex", startIndex);
    const searchQuery = urlParams.toString();
    const res = await fetch(`/api/package/get-packages?${searchQuery}`);
    const data = await res.json();
    if (data?.packages?.length < 9) {
      setShowMoreBtn(false);
    }
    setAllPackages([...allPackages, ...data?.packages]);
  };

  return (
    <div className="flex flex-col md:flex-row">
      <div className="p-7 border-b-2 md:border-r-2 md:min-h-screen">

          {/* Price Range Filter */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Price Range:</label>
            <input
              type="number"
              id="minPrice"
              placeholder="Min Price"
              className="border rounded-lg p-2"
              value={sideBarSearchData.minPrice}
              onChange={handleChange}
            />
            <input
              type="number"
              id="maxPrice"
              placeholder="Max Price"
              className="border rounded-lg p-2"
              value={sideBarSearchData.maxPrice}
              onChange={handleChange}
            />
          </div>

          {/* Accommodation Filter */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Accommodation:</label>
            <select
              id="accommodation"
              className="border rounded-lg p-2"
              value={sideBarSearchData.accommodation}
              onChange={handleChange}
            >
              <option value="">All</option>
              <option value="5 Star Hotel">5 Star Hotel</option>
              <option value="4 Star Hotel">4 Star Hotel</option>
              <option value="3 Star Hotel">3 Star Hotel</option>
              <option value="Resort">Resort</option>
              <option value="Villa">Villa</option>
              <option value="Hostel">Hostel</option>
            </select>
          </div>

          {/* Transportation Filter */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Transportation:</label>
            <select
              id="transportation"
              className="border rounded-lg p-2"
              value={sideBarSearchData.transportation}
              onChange={handleChange}
            >
              <option value="">All</option>
              <option value="Flight">Flight</option>
              <option value="Train">Train</option>
              <option value="Bus">Bus</option>
              <option value="Car">Car</option>
              <option value="Cruise">Cruise</option>
            </select>
          </div>

          {/* Meals Filter */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Meals:</label>
            <select
              id="meals"
              className="border rounded-lg p-2"
              value={sideBarSearchData.meals}
              onChange={handleChange}
            >
              <option value="">All</option>
              <option value="Breakfast">Breakfast</option>
              <option value="Half Board">Half Board</option>
              <option value="Full Board">Full Board</option>
              <option value="All Inclusive">All Inclusive</option>
            </select>
          </div>

          {/* Days Filter */}
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Duration (Days):</label>
            <select
              id="days"
              className="border rounded-lg p-2"
              value={sideBarSearchData.days}
              onChange={handleChange}
            >
              <option value="">All</option>
              <option value="3">3 Days</option>
              <option value="5">5 Days</option>
              <option value="7">7 Days</option>
              <option value="10">10 Days</option>
              <option value="14">14 Days</option>
            </select>
          </div>

        <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
          <div className="flex items-center gap-2">
            <label className="whitespace-nowrap font-semibold">Search:</label>
            <input
              type="text"
              id="searchTerm"
              placeholder="Search"
              className="border rounded-lg p-3 w-full"
              value={sideBarSearchData.searchTerm}
              onChange={handleChange}
            />
          </div>
          <div className="flex gap-2 flex-wrap items-center">
            <label className="font-semibold">Type:</label>
            <div className="flex gap-2">
              <input
                type="checkbox"
                id="offer"
                className="w-5"
                checked={sideBarSearchData.offer}
                onChange={handleChange}
              />
              <span>Offer</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <label className="font-semibold">Sort:</label>
            <select
              onChange={handleChange}
              defaultValue={"created_at_desc"}
              id="sort_order"
              className="p-3 border rounded-lg"
            >
              <option value="packagePrice_desc">Price high to low</option>
              <option value="packagePrice_asc">Price low to high</option>
              <option value="packageRating_desc">Top Rated</option>
              <option value="packageTotalRatings_desc">Most Rated</option>
              <option value="createdAt_desc">Latest</option>
              <option value="createdAt_asc">Oldest</option>
            </select>
          </div>
          <button className="bg-slate-700 rounded-lg text-white p-3 uppercase hover:opacity-95">
            Search
          </button>
        </form>
      </div>
      {/* ------------------------------------------------------------------------------- */}
      <div className="flex-1">
        <h1 className="text-xl font-semibold border-b p-3 text-slate-700 mt-5">
          Package Results:
        </h1>
        <div className="w-full p-5 grid 2xl:grid-cols-4 xlplus:grid-cols-3 lg:grid-cols-2 gap-2">
          {!loading && allPackages.length === 0 && (
            <p className="text-xl text-slate-700">No Packages Found!</p>
          )}
          {loading && (
            <p className="text-xl text-slate-700 text-center w-full">
              Loading...
            </p>
          )}
          {!loading &&
            allPackages &&
            allPackages.map((packageData, i) => (
              <PackageCard key={i} packageData={packageData} />
            ))}
        </div>
        {showMoreBtn && (
          <button
            onClick={onShowMoreSClick}
            className="text-sm bg-green-700 text-white hover:underline p-2 m-3 rounded text-center w-max"
          >
            Show More
          </button>
        )}
      </div>
    </div>
  );
};

export default Search;
