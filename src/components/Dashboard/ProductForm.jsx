import { useState } from "react";

const emptyProduct = {
    name: "",
    price: "",
    old_price: "",
    discount: "",
    image: "",
    image_hover: "",
};

const ProductForm = ({
    initialValues = emptyProduct,
    onSubmit,
    loading,
    buttonText,
}) => {
    const [form, setForm] = useState({ ...emptyProduct, ...initialValues });
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            name: form.name,
            price: Number(form.price),
            old_price:
                form.old_price === "" || form.old_price === null
                    ? null
                    : Number(form.old_price),
            discount:
                form.discount === "" || form.discount === null
                    ? null
                    : Number(form.discount),
            image: form.image,
            image_hover: form.image_hover || null,
        });
    };
    return (
        <form onSubmit={handleSubmit}>
            <label className="form-label">Name</label>
            <input
                name="name"
                type="text"
                className="form-control mb-3"
                value={form.name ?? ""}
                onChange={handleChange}
                required
            />
            <div className="row">
                <div className="col-md-4">
                    <label className="form-label">Price</label>
                    <input
                        step="0.01"
                        name="price"
                        type="number"
                        className="form-control mb-3"
                        value={form.price ?? ""}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="col-md-4">
                    <label className="form-label">Old price</label>
                    <input
                        step="0.01"
                        name="old_price"
                        type="number"
                        className="form-control mb-3"
                        value={form.old_price ?? ""}
                        onChange={handleChange}
                    />
                </div>
                <div className="col-md-4">
                    <label className="form-label">Discount (%)</label>
                    <input
                        name="discount"
                        type="number"
                        className="form-control mb-3"
                        value={form.discount ?? ""}
                        onChange={handleChange}
                    />
                </div>
            </div>
            <label className="form-label">Image URL</label>
            <input
                type="text"
                name="image"
                className="form-control mb-3"
                value={form.image ?? ""}
                onChange={handleChange}
                required
            />

            <label className="form-label">Hover image URL</label>
            <input
                type="text"
                name="image_hover"
                className="form-control mb-3"
                value={form.image_hover ?? ""}
                onChange={handleChange}
            />

            {form.image && (
                <img
                    src={form.image}
                    alt="preview"
                    style={{ width: "120px", marginBottom: "16px" }}
                />
            )}
            <button type="submit" className="btn btn-warning w-100" disabled={loading}>{loading ? 'Please wait...' : buttonText}</button>

        </form>
    );
};

export default ProductForm;
