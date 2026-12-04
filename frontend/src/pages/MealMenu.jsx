
import { useState } from 'react';
import Navbar from '../components/Navbar';

function MealMenu() {
  const [date, setDate] = useState('');
  const [grade, setGrade] = useState('');
  const [supplier, setSupplier] = useState('');
  const [mealType, setMealType] = useState('regular');

  const [rice, setRice] = useState('');
  const [vegetables, setVegetables] = useState(['']);
  const [protein, setProtein] = useState('');
  const [fruits, setFruits] = useState(['']);

  const [alternativeFoods, setAlternativeFoods] = useState(['']);
  const [reason, setReason] = useState('');

  const addItem = (list, setList) => {
    setList([...list, '']);
  };

  const updateItem = (index, value, list, setList) => {
    const updated = [...list];
    updated[index] = value;
    setList(updated);
  };

  const removeItem = (index, list, setList) => {
    setList(list.filter((_, i) => i !== index));
  };

  const renderFoodInputs = (list, setList, placeholder) => (
    <>
      {list.map((item, index) => (
        <div className="d-flex gap-2 mb-2" key={index}>
          <input
            type="text"
            className="form-control"
            placeholder={placeholder}
            value={item}
            onChange={(e) =>
              updateItem(index, e.target.value, list, setList)
            }
            required
          />

          {list.length > 1 && (
            <button
              type="button"
              className="btn btn-outline-danger"
              onClick={() => removeItem(index, list, setList)}
            >
              Remove
            </button>
          )}
        </div>
      ))}

      <button
        type="button"
        className="btn btn-outline-success btn-sm mt-2"
        onClick={() => addItem(list, setList)}
      >
        + Add Another
      </button>
    </>
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const menu = {
      date,
      grade,
      supplier,
      mealType,

      ...(mealType === 'regular'
        ? {
            rice,
            vegetables: vegetables.filter(item => item.trim()),
            protein,
            fruits: fruits.filter(item => item.trim())
          }
        : {
            alternativeFoods: alternativeFoods.filter(
              item => item.trim()
            ),
            reason
          })
    };

    console.log('Daily Meal Menu:', menu);

    alert('Meal menu saved successfully!');

    setDate('');
    setGrade('');
    setSupplier('');
    setMealType('regular');
    setRice('');
    setVegetables(['']);
    setProtein('');
    setFruits(['']);
    setAlternativeFoods(['']);
    setReason('');
  };

  return (
    <>
      <Navbar />

      <div className="container-fluid nutri-background min-vh-100 p-4">
        <div className="container">

          <h2 className="fw-bold text-success mb-2">
            Daily Meal Menu
          </h2>

          <p className="text-secondary mb-4">
            Record the actual food items served to each grade.
          </p>

          <div className="card shadow-sm rounded-4 p-4">
            <form onSubmit={handleSubmit}>

              {/* Date */}
              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Select Date
                </label>

                <input
                  type="date"
                  className="form-control"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              {/* Grade */}
              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Select Grade
                </label>

                <select
                  className="form-select"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  required
                >
                  <option value="">Choose Grade</option>
                  <option value="Grade 1">Grade 1</option>
                  <option value="Grade 2">Grade 2</option>
                  <option value="Grade 3">Grade 3</option>
                  <option value="Grade 4">Grade 4</option>
                  <option value="Grade 5">Grade 5</option>
                </select>
              </div>

              {/* Supplier */}
              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Supplier Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter supplier name"
                  value={supplier}
                  onChange={(e) => setSupplier(e.target.value)}
                  required
                />
              </div>

              {/* Meal Type */}
              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Select Meal Type
                </label>

                <div className="row g-3">

                  <div className="col-md-6">
                    <div
                      className={`border rounded-3 p-3 h-100 ${
                        mealType === 'regular'
                          ? 'border-success bg-success-subtle'
                          : ''
                      }`}
                    >
                      <div className="form-check">
                        <input
                          type="radio"
                          className="form-check-input"
                          id="regular"
                          name="mealType"
                          checked={mealType === 'regular'}
                          onChange={() => setMealType('regular')}
                        />

                        <label
                          className="form-check-label fw-bold"
                          htmlFor="regular"
                        >
                          Regular Meal
                        </label>
                      </div>

                      <small className="text-secondary">
                        Rice, vegetables, meat/fish/egg and fruits.
                      </small>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div
                      className={`border rounded-3 p-3 h-100 ${
                        mealType === 'alternative'
                          ? 'border-warning bg-warning-subtle'
                          : ''
                      }`}
                    >
                      <div className="form-check">
                        <input
                          type="radio"
                          className="form-check-input"
                          id="alternative"
                          name="mealType"
                          checked={mealType === 'alternative'}
                          onChange={() => setMealType('alternative')}
                        />

                        <label
                          className="form-check-label fw-bold"
                          htmlFor="alternative"
                        >
                          Alternative Meal
                        </label>
                      </div>

                      <small className="text-secondary">
                        Add different food items served instead.
                      </small>
                    </div>
                  </div>

                </div>
              </div>

              {/* Regular Meal Fields */}
              {mealType === 'regular' && (
                <>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Rice
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Red rice"
                      value={rice}
                      onChange={(e) => setRice(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Vegetables
                    </label>

                    {renderFoodInputs(
                      vegetables,
                      setVegetables,
                      'Enter vegetable'
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Meat / Fish / Egg
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Fish curry"
                      value={protein}
                      onChange={(e) => setProtein(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Fruits
                    </label>

                    {renderFoodInputs(
                      fruits,
                      setFruits,
                      'Enter fruit'
                    )}
                  </div>
                </>
              )}

              {/* Alternative Meal Fields */}
              {mealType === 'alternative' && (
                <div className="mb-4">

                  <h5 className="fw-bold text-success mb-3">
                    Alternative Food Items
                  </h5>

                  <label className="form-label fw-semibold">
                    Food Items Served
                  </label>

                  {renderFoodInputs(
                    alternativeFoods,
                    setAlternativeFoods,
                    'Enter food item'
                  )}

                  <div className="mt-4">
                    <label className="form-label fw-semibold">
                      Reason for Changing the Meal
                    </label>

                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Explain why the regular meal was changed..."
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      required
                    />
                  </div>

                </div>
              )}

              <button
                type="submit"
                className="btn btn-success px-4 py-2"
              >
                Save Daily Meal Menu
              </button>

            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default MealMenu;
