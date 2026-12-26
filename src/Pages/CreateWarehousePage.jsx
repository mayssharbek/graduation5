
import {
  Warehouse,
  CircleArrowUp,
  PackageOpen,
  RotateCcw,
  X,
  Search,
  ArrowLeft,
  Plus,
  Sun,
} from "lucide-react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useWarehouses } from "../context/WarehousesContext";
import warehouseImg from "../assets/warehouse-illustration.jpg";
import "./CreateWarehousePage.css";

function CreateWarehousePage() {
  const { addWarehouse, warehouses = [] } = useWarehouses();
  const navigate = useNavigate();

  // Basic Information
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");

  // Location Details
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [region, setRegion] = useState("");
  const [address, setAddress] = useState("");

  // Storage Capacity
  const [totalArea, setTotalArea] = useState("");
  const [usedCapacity, setUsedCapacity] = useState("");
  const [sectionsCount, setSectionsCount] = useState(1);

  // Status
  const [status, setStatus] = useState("Active");

  // Search
  const [searchTerm, setSearchTerm] = useState("");

  // Form State
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // ADD SECTION
  const handleAddSection = () => {
    navigate("/app/warehouses/add-section", {
      state: {
        warehouse: {
          name,
          code,
          type,
          description,
          country,
          city,
          region,
          address,
          totalArea,
          usedCapacity,
          status,
        },
        sectionsCount,
      },
    });
  };

  // RESET FORM
  const handleReset = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all fields?"
    );

    if (!confirmed) return;

    setName("");
    setCode("");
    setType("");
    setDescription("");

    setCountry("");
    setCity("");
    setRegion("");
    setAddress("");

    setTotalArea("");
    setUsedCapacity("");
    setSectionsCount(1);

    setStatus("Active");

    setSearchTerm("");
    setError("");
  };

  // SUBMIT FORM
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const warehouseCode = code.trim().toUpperCase();

    if (!name.trim() || !warehouseCode) {
      setError("Please enter warehouse name and code.");
      return;
    }

    const duplicateCode = warehouses.some(
      (warehouse) =>
        String(warehouse.id).toUpperCase() === warehouseCode
    );

    if (duplicateCode) {
      setError("This warehouse code already exists.");
      return;
    }

    const capacityNum = Number(totalArea);
    const usedCapacityNum = Number(usedCapacity || 0);

    if (
      !Number.isFinite(capacityNum) ||
      capacityNum <= 0
    ) {
      setError("Please enter a valid total capacity.");
      return;
    }

    if (
      !Number.isFinite(usedCapacityNum) ||
      usedCapacityNum < 0 ||
      usedCapacityNum > capacityNum
    ) {
      setError(
        "Used capacity must be between 0 and total capacity."
      );
      return;
    }

    const newWarehouse = {
      id: warehouseCode,
      name: name.trim(),
      type: type.trim(),
      description: description.trim(),

      country: country.trim(),
      city: city.trim(),
      region: region.trim(),
      address: address.trim(),

      location: city.trim() || country.trim(),

      capacity: capacityNum,
      usedCapacity: usedCapacityNum,
      availableCapacity: capacityNum - usedCapacityNum,

      sectionsCount: Number(sectionsCount),

      status,
    };

    try {
      setSaving(true);

      await addWarehouse(newWarehouse);

      navigate("/app/warehouses");
    } catch (err) {
      setError(
        err?.message ||
          "Something went wrong while creating warehouse."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      className="create-warehouse-page"
      onSubmit={handleSubmit}
    >
      {/* HEADER */}

      <div className="create-page-header">
        <div className="header-left">

          <div className="header-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="create-heading">
            <button
              type="button"
              className="back-button"
              onClick={() => navigate("/app/warehouses")}
            >
              <ArrowLeft size={22} />
            </button>

            <div>
              <h1>Create New Warehouse</h1>
              <p>Add a new warehouse to the system</p>
            </div>
          </div>
        </div>

        <div className="header-image-wrapper">
          <img
            className="warehouse-header-image"
            src={warehouseImg}
            alt="Warehouse illustration"
          />
        </div>
      </div>

      {/* FORM CARDS */}

      <div className="warehouse-form-grid">

        {/* BASIC INFORMATION */}

        <section className="warehouse-form-card">
          <h3 className="form-section-title">
            <Warehouse size={23} strokeWidth={2.5} />
            Basic Information
          </h3>

          <div className="form-fields-grid">

            <div className="form-field">
              <label>Warehouse Name</label>
              <input
                type="text"
                placeholder="Enter Warehouse name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label>Warehouse Code</label>
              <input
                type="text"
                placeholder="e.g. WH004"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label>Warehouse Type</label>
              <input
                type="text"
                placeholder="Select type"
                value={type}
                onChange={(e) => setType(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label>Description</label>
              <input
                type="text"
                placeholder="Enter a brief description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

          </div>
        </section>

        {/* LOCATION DETAILS */}

        <section className="warehouse-form-card">
          <h3 className="form-section-title">
            <CircleArrowUp size={23} strokeWidth={2.5} />
            Location Details
          </h3>

          <div className="form-fields-grid">

            <div className="form-field">
              <label>Country</label>
              <input
                type="text"
                placeholder="Select country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label>City</label>
              <input
                type="text"
                placeholder="Select city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label>Region</label>
              <input
                type="text"
                placeholder="Select region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label>Address</label>
              <input
                type="text"
                placeholder="Enter full Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

          </div>
        </section>

        {/* STORAGE CAPACITY */}

        <section className="warehouse-form-card">
          <h3 className="form-section-title">
            <PackageOpen size={23} strokeWidth={2} />
            Storage Capacity
          </h3>

          <div className="capacity-fields">

            <div className="form-field">
              <label>Total Area (m2)</label>
              <input
                type="number"
                min="1"
                placeholder="e.g. 1000"
                value={totalArea}
                onChange={(e) => setTotalArea(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label>Used Capacity (m2)</label>
              <input
                type="number"
                min="0"
                max={totalArea || undefined}
                placeholder="Enter used capacity"
                value={usedCapacity}
                onChange={(e) => setUsedCapacity(e.target.value)}
              />
            </div>

          </div>

          {/* ADD SECTION BUTTON */}

          <button
            type="button"
            className="add-section-button"
            onClick={handleAddSection}
          >
            <Plus size={17} />
            Add Section
          </button>

        </section>

        {/* WAREHOUSE STATUS */}

        <section className="warehouse-form-card">
          <h3 className="form-section-title">
            <Sun size={23} strokeWidth={2.5} />
            Warehouse Status
          </h3>

          <div className="status-card-content">
            <p className="status-card-hint">
              Select the current operational status of this warehouse
            </p>

            <div className="status-options-card">
              {[
                { value: "Active", label: "Active" },
                { value: "Inactive", label: "Inactive" },
                {
                  value: "Maintenance",
                  label: "Under Maintenance",
                },
              ].map((item) => (
                <label
                  key={item.value}
                  className="status-option-card"
                >
                  <input
                    type="radio"
                    name="status"
                    value={item.value}
                    checked={status === item.value}
                    onChange={(e) => setStatus(e.target.value)}
                  />

                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>
        </section>

      </div>

      {/* FOOTER */}

      <div className="warehouse-form-footer">
        <div className="form-actions">

          <button
            type="button"
            className="reset-button"
            onClick={handleReset}
            disabled={saving}
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <button
            type="button"
            className="cancel-button"
            onClick={() => navigate("/app/warehouses")}
            disabled={saving}
          >
            <X size={17} />
            Cancel
          </button>

          <button
            type="submit"
            className="create-button"
            disabled={saving}
          >
            <Warehouse size={17} />
            {saving ? "Creating..." : "Create Warehouse"}
          </button>

        </div>
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

    </form>
  );
}

export default CreateWarehousePage;
