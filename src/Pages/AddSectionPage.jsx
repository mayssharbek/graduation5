
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  FiHash,
  FiGrid,
  FiBox,
  FiLayers,
  FiColumns,
  FiActivity,
  FiRotateCcw,
  FiPlusCircle,
  FiArrowLeft,
  FiChevronDown,
} from "react-icons/fi";

import { FaWarehouse } from "react-icons/fa6";

import { useWarehouses } from "../context/WarehousesContext";
import "./AddSectionPage.css";

const SECTION_TYPES = [
  "General Storage",
  "Refrigerated & Frozen",
  "Fragile Materials",
  "Receiving & Temporary",
  "Returns & Damaged Items",
];

const SECTION_STATUSES = [
  { value: "Active", label: "Active" },
  { value: "Temporarily Closed", label: "Temporarily Closed" },
  { value: "Under Maintenance", label: "Under Maintenance" },
  { value: "Full", label: "Full" },
];

const getWarehouseValue = (warehouse) =>
  String(warehouse.code || warehouse.id || warehouse.name || "").trim();

const getWarehouseName = (warehouse) =>
  typeof warehouse.name === "string" ? warehouse.name.trim() : "";

const normalizeDigits = (value) =>
  String(value)
    .replace(/[٠-٩]/g, (digit) =>
      "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(digit)]
    )
    .replace(/[۰-۹]/g, (digit) =>
      "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(digit)]
    );

function AddSectionPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const { warehouses = [], addSection } = useWarehouses();

  const incomingState = location.state || {};
  const incomingWarehouse = incomingState.warehouse || null;

  const initialWarehouseValue = incomingWarehouse
    ? getWarehouseValue(incomingWarehouse)
    : "";

  const [sectionForm, setSectionForm] = useState({
    warehouse: initialWarehouseValue,
    sectionCode: "",
    sectionType: "General Storage",
    capacity: "",
    shelvesPerAisle: "2",
    numberOfAisles: "2",
    status: "Active",
  });

  const [addedSections, setAddedSections] = useState(
    Array.isArray(incomingState.sections) ? incomingState.sections : []
  );

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    if (initialWarehouseValue) {
      setSectionForm((prev) => ({
        ...prev,
        warehouse: prev.warehouse || initialWarehouseValue,
      }));
    }
  }, [initialWarehouseValue]);

  const handleFieldChange = (field, value) => {
    setError("");
    setSuccessMessage("");

    setSectionForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleStepChange = (field, delta) => {
    setError("");
    setSuccessMessage("");

    setSectionForm((prev) => {
      const currentValue = Number(prev[field]) || 0;

      return {
        ...prev,
        [field]: String(Math.max(0, currentValue + delta)),
      };
    });
  };

  const handleReset = () => {
    setSectionForm({
      warehouse: initialWarehouseValue,
      sectionCode: "",
      sectionType: "General Storage",
      capacity: "",
      shelvesPerAisle: "2",
      numberOfAisles: "2",
      status: "Active",
    });

    setOpenDropdown(null);
    setError("");
    setSuccessMessage("");
  };

  const warehouseOptions = warehouses.filter((wh) => {
    if (!wh || typeof wh !== "object") return false;

    const name = getWarehouseName(wh);

    if (!name || name.length < 2) return false;
    if (/^WH[-_ ]?\d+$/i.test(name)) return false;

    return true;
  });

  if (incomingWarehouse && typeof incomingWarehouse === "object") {
    const incomingName = getWarehouseName(incomingWarehouse);
    const incomingValue = getWarehouseValue(incomingWarehouse);

    const alreadyExists = warehouseOptions.some(
      (wh) => getWarehouseValue(wh) === incomingValue
    );

    if (
      incomingName.length >= 2 &&
      !/^WH[-_ ]?\d+$/i.test(incomingName) &&
      !alreadyExists
    ) {
      warehouseOptions.unshift(incomingWarehouse);
    }
  }

  const selectedWarehouse = warehouseOptions.find(
    (wh) => getWarehouseValue(wh) === sectionForm.warehouse
  );

  const selectDropdownValue = (field, value) => {
    handleFieldChange(field, value);
    setOpenDropdown(null);
  };

  const handleAddSectionSubmit = async (e) => {
    e.preventDefault();

    setOpenDropdown(null);
    setError("");
    setSuccessMessage("");

    if (!sectionForm.warehouse.trim()) {
      setError("Please select a warehouse.");
      return;
    }

    if (!sectionForm.sectionCode.trim()) {
      setError("Please enter a section code.");
      return;
    }

    if (!sectionForm.sectionType) {
      setError("Please select a section type.");
      return;
    }

    const capacityNum = Number(sectionForm.capacity);

    if (!Number.isFinite(capacityNum) || capacityNum <= 0) {
      setError("Please enter a valid capacity.");
      return;
    }

    const shelvesNum = Number(sectionForm.shelvesPerAisle);
    const aislesNum = Number(sectionForm.numberOfAisles);

    if (
      !Number.isFinite(shelvesNum) ||
      shelvesNum < 0 ||
      !Number.isFinite(aislesNum) ||
      aislesNum < 0
    ) {
      setError("Layout numbers must be 0 or greater.");
      return;
    }

    const newSection = {
      id: `${sectionForm.sectionCode.trim()}-${Date.now()}`,
      warehouse: sectionForm.warehouse.trim(),
      sectionCode: sectionForm.sectionCode.trim(),
      sectionType: sectionForm.sectionType,
      capacity: capacityNum,
      shelvesPerAisle: shelvesNum,
      numberOfAisles: aislesNum,
      totalShelves: shelvesNum * aislesNum,
      status: sectionForm.status,
    };

    try {
      setSaving(true);

      if (typeof addSection === "function") {
        await addSection(newSection);
      }

      setAddedSections((prev) => [...prev, newSection]);

      setSuccessMessage(
        `Section "${newSection.sectionCode}" added successfully.`
      );

      setSectionForm((prev) => ({
        ...prev,
        sectionCode: "",
        capacity: "",
        shelvesPerAisle: "2",
        numberOfAisles: "2",
        status: "Active",
      }));
    } catch (err) {
      setError(
        err?.message || "Something went wrong while adding the section."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleBackToWarehouse = () => {
    if (incomingWarehouse) {
      navigate(-1, {
        state: {
          ...incomingState,
          sectionsCount:
            (incomingState.sectionsCount || 1) + addedSections.length,
          sections: addedSections,
        },
      });
    } else {
      navigate("/warehouses");
    }
  };

  return (
    <div className="add-section-page">
      <form
        className="add-section-card"
        onSubmit={handleAddSectionSubmit}
      >
        {/* Header */}
        <div className="section-form-header">
          <button
            type="button"
            className="section-back-btn"
            onClick={handleBackToWarehouse}
            title="Back"
          >
            <FiArrowLeft size={20} />
          </button>

          <div className="section-header-icon">
            <FaWarehouse size={24} />
          </div>

          <div className="section-header-text">
            <h1>Add warehouse Section</h1>
            <p>Add a new section to the warehouse</p>
          </div>
        </div>

        {/* Form Body */}
        <div className="section-form-body">

          {/* Warehouse */}
          <div className="section-field-group">
            <label className="section-label">
              <span className="req-star">*</span>
              Warehouse
              <FaWarehouse size={16} className="label-icon" />
            </label>

            <div className="custom-dropdown">
              <button
                type="button"
                className={`custom-dropdown-trigger ${
                  openDropdown === "warehouse" ? "is-open" : ""
                }`}
                onClick={() =>
                  setOpenDropdown((prev) =>
                    prev === "warehouse" ? null : "warehouse"
                  )
                }
                aria-expanded={openDropdown === "warehouse"}
                aria-haspopup="listbox"
              >
                <span
                  className={
                    !selectedWarehouse ? "dropdown-placeholder" : ""
                  }
                >
                  {selectedWarehouse
                    ? getWarehouseName(selectedWarehouse)
                    : "Select Warehouse"}
                </span>

                <FiChevronDown
                  size={18}
                  className={`custom-dropdown-icon ${
                    openDropdown === "warehouse" ? "rotated" : ""
                  }`}
                />
              </button>

              {openDropdown === "warehouse" && (
                <div className="custom-dropdown-options" role="listbox">
                  <button
                    type="button"
                    className={`custom-dropdown-option ${
                      !sectionForm.warehouse ? "selected" : ""
                    }`}
                    onClick={() => selectDropdownValue("warehouse", "")}
                    role="option"
                    aria-selected={!sectionForm.warehouse}
                  >
                    Select Warehouse
                  </button>

                  {warehouseOptions.map((wh) => {
                    const value = getWarehouseValue(wh);
                    const isSelected = sectionForm.warehouse === value;

                    return (
                      <button
                        key={value}
                        type="button"
                        className={`custom-dropdown-option ${
                          isSelected ? "selected" : ""
                        }`}
                        onClick={() =>
                          selectDropdownValue("warehouse", value)
                        }
                        role="option"
                        aria-selected={isSelected}
                      >
                        {getWarehouseName(wh)}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Section Code */}
          <div className="section-field-group">
            <label className="section-label" htmlFor="sectionCode">
              <span className="req-star">*</span>
              Section Code
              <FiHash size={16} className="label-icon" />
            </label>

            <input
              id="sectionCode"
              type="text"
              className="section-control"
              placeholder="Enter Section Code"
              value={sectionForm.sectionCode}
              onChange={(e) =>
                handleFieldChange("sectionCode", e.target.value)
              }
            />
          </div>

          {/* Section Type */}
          <div className="section-field-group">
            <label className="section-label">
              <span className="req-star">*</span>
              Section Type
              <FiGrid size={16} className="label-icon" />
            </label>

            <div className="custom-dropdown">
              <button
                type="button"
                className={`custom-dropdown-trigger ${
                  openDropdown === "sectionType" ? "is-open" : ""
                }`}
                onClick={() =>
                  setOpenDropdown((prev) =>
                    prev === "sectionType" ? null : "sectionType"
                  )
                }
                aria-expanded={openDropdown === "sectionType"}
                aria-haspopup="listbox"
              >
                <span className="dropdown-selected-value">
                  {sectionForm.sectionType}
                </span>

                <FiChevronDown
                  size={18}
                  className={`custom-dropdown-icon ${
                    openDropdown === "sectionType" ? "rotated" : ""
                  }`}
                />
              </button>

              {openDropdown === "sectionType" && (
                <div className="custom-dropdown-options" role="listbox">
                  {SECTION_TYPES.map((typeOption) => {
                    const isSelected =
                      sectionForm.sectionType === typeOption;

                    return (
                      <button
                        key={typeOption}
                        type="button"
                        className={`custom-dropdown-option ${
                          isSelected ? "selected" : ""
                        }`}
                        onClick={() =>
                          selectDropdownValue("sectionType", typeOption)
                        }
                        role="option"
                        aria-selected={isSelected}
                      >
                        {typeOption}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Capacity */}
          <div className="section-field-group">
            <label className="section-label" htmlFor="sectionCapacity">
              <span className="req-star">*</span>
              Capacity
              <FiBox size={16} className="label-icon" />
            </label>

            <input
              id="sectionCapacity"
              type="number"
              min="1"
              className="section-control"
              placeholder="Enter capacity (e.g. 1000 units)"
              value={sectionForm.capacity}
              onChange={(e) =>
                handleFieldChange("capacity", e.target.value)
              }
            />
          </div>

          {/* Layout Structure */}
          <div className="section-field-group">
            <div className="layout-structure-box">
              <span className="section-label layout-main-label">
                <span className="req-star">*</span>
                Layout Structure
              </span>

              <div className="layout-structure-fields">

                {/* Shelves per Aisle */}
                <div className="layout-sub-field">
                  <label
                    className="layout-sub-label"
                    htmlFor="shelvesPerAisle"
                  >
                    <span className="req-star">*</span>
                    Shelves per Aisle
                    <FiLayers size={15} className="label-icon" />
                  </label>

                  <div className="stepper-control">
                    <input
                      id="shelvesPerAisle"
                      type="text"
                      lang="en"
                      dir="ltr"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={normalizeDigits(sectionForm.shelvesPerAisle)}
                      onChange={(e) =>
                        handleFieldChange(
                          "shelvesPerAisle",
                          normalizeDigits(e.target.value)
                        )
                      }
                    />

                    <div className="stepper-arrows">
                      <button
                        type="button"
                        aria-label="Increase shelves per aisle"
                        onClick={() =>
                          handleStepChange("shelvesPerAisle", 1)
                        }
                      >
                        ▲
                      </button>

                      <button
                        type="button"
                        aria-label="Decrease shelves per aisle"
                        onClick={() =>
                          handleStepChange("shelvesPerAisle", -1)
                        }
                      >
                        ▼
                      </button>
                    </div>
                  </div>
                </div>

                {/* Number of Aisles */}
                <div className="layout-sub-field">
                  <label
                    className="layout-sub-label"
                    htmlFor="numberOfAisles"
                  >
                    <span className="req-star">*</span>
                    Number of Aisles
                    <FiColumns size={15} className="label-icon" />
                  </label>

                  <div className="stepper-control">
                    <input
                      id="numberOfAisles"
                      type="text"
                      lang="en"
                      dir="ltr"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={normalizeDigits(sectionForm.numberOfAisles)}
                      onChange={(e) =>
                        handleFieldChange(
                          "numberOfAisles",
                          normalizeDigits(e.target.value)
                        )
                      }
                    />

                    <div className="stepper-arrows">
                      <button
                        type="button"
                        aria-label="Increase number of aisles"
                        onClick={() =>
                          handleStepChange("numberOfAisles", 1)
                        }
                      >
                        ▲
                      </button>

                      <button
                        type="button"
                        aria-label="Decrease number of aisles"
                        onClick={() =>
                          handleStepChange("numberOfAisles", -1)
                        }
                      >
                        ▼
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Section Status */}
          <div className="section-field-group">
            <span className="section-label">
              <span className="req-star">*</span>
              Section Status
              <FiActivity size={16} className="label-icon" />
            </span>

            <div className="section-status-row">
              {SECTION_STATUSES.map((status) => {
                const isSelected = sectionForm.status === status.value;

                const statusClass = status.value
                  .toLowerCase()
                  .replaceAll(" ", "-");

                return (
                  <button
                    key={status.value}
                    type="button"
                    className={`status-pill-btn status-${statusClass} ${
                      isSelected ? "active" : ""
                    }`}
                    onClick={() =>
                      handleFieldChange("status", status.value)
                    }
                    aria-pressed={isSelected}
                  >
                    <span className="status-radio-dot">
                      {isSelected && (
                        <span className="status-radio-inner" />
                      )}
                    </span>

                    <span>{status.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback */}
          {error && (
            <p className="section-feedback error" role="alert">
              {error}
            </p>
          )}

          {successMessage && (
            <p className="section-feedback success" role="status">
              {successMessage}
            </p>
          )}

          {/* Actions */}
          <div className="section-form-actions">
            <button
              type="button"
              className="section-reset-btn"
              onClick={handleReset}
              disabled={saving}
            >
              <FiRotateCcw size={15} />
              Reset
            </button>

            <button
              type="submit"
              className="section-submit-btn"
              disabled={saving}
            >
              <FiPlusCircle size={16} />
              {saving ? "Adding..." : "Add Section"}
            </button>
          </div>

          {/* Added Sections Preview */}
          {addedSections.length > 0 && (
            <div className="added-sections-list">
              <h3>Added Sections ({addedSections.length})</h3>

              <div className="added-sections-items">
                {addedSections.map((section) => (
                  <div
                    key={section.id}
                    className="added-section-chip"
                  >
                    <strong>{section.sectionCode}</strong>
                    <span>• {section.sectionType}</span>
                    <span>• {section.capacity} units</span>
                    <span>
                      • {section.shelvesPerAisle}×
                      {section.numberOfAisles}
                    </span>
                    <span className="chip-status">
                      {section.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </form>
    </div>
  );
}

export default AddSectionPage;
