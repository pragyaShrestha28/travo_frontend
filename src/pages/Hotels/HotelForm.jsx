// import React, { useState } from "react";
// import { Form, Button, Alert, Container, Card, Image } from "react-bootstrap";
// import { useNavigate } from "react-router-dom";
// import Sidebar from "../../components/Sidebar";
// import { createHotel } from "../../services/api";
// // import {images} from "../../../public/images/Hotels/hotel.jpg"
// // import {images_one} from "../../../public/images/Hotels/hotel.jpg"
// // import {images_two} from "../../../public/images/Hotels/hotel.jpg"
// // import {images_three} from "../../../public/images/Hotels/hotel.jpg"
// // import {images_four} from "../../../public/images/Hotels/hotel.jpg"

// export default function HotelForm() {
//   const [formData, setFormData] = useState({
//     name: "",
//     city: "",
//     rating: 5,
//     number_of_bookings: 0,
//     address: "",
//     image_url: "",
//   });
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const navigate = useNavigate();

//   // List your available hotel images here (public/images/hotels)
//   const hotelImages = [
//     "/public/images/Hotels/hotel.jpg",
//     "/public/images/Hotels/hotel2.jpg",
//     "/public/images/Hotels/hotel3.jpg",
//     "/public/images/Hotels/hotel4.jpg",
//     "/public/images/Hotels/hotel5.jpg"
//   ];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: name === "rating" || name === "number_of_bookings" ? Number(value) : value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await createHotel(formData);
//       setSuccess("Hotel added successfully!");
//       setError("");
//       setTimeout(() => navigate("/hotels"), 1000);
//     } catch (err) {
//       console.error(err);
//       setError(err?.message || "Failed to add hotel. Try again.");
//     }
//   };

//   return (
//     <div style={{ display: "flex" }}>
//       <Sidebar />
//       <Container fluid style={{ padding: "20px" }}>
//         <div className="page-header">
//           <h2>Add New Hotel</h2>
//           <p>Publish a hotel to make it discoverable.</p>
//         </div>

//         <Card className="p-4 stat-card">
//           {error && <Alert variant="danger">{error}</Alert>}
//           {success && <Alert variant="success">{success}</Alert>}
//           <Form onSubmit={handleSubmit}>
//             <Form.Group className="mb-3">
//               <Form.Label>Name</Form.Label>
//               <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} required />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>City</Form.Label>
//               <Form.Control type="text" name="city" value={formData.city} onChange={handleChange} required />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Rating (1–10)</Form.Label>
//               <Form.Control type="number" name="rating" min="1" max="10" value={formData.rating} onChange={handleChange} />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Number of Bookings</Form.Label>
//               <Form.Control
//                 type="number"
//                 name="number_of_bookings"
//                 min="0"
//                 value={formData.number_of_bookings}
//                 onChange={handleChange}
//               />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Address</Form.Label>
//               <Form.Control as="textarea" name="address" value={formData.address} onChange={handleChange} />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Select Hotel Image</Form.Label>
//               <div className="d-flex flex-wrap gap-3">
//                 {hotelImages.map((img) => (
//                   <div key={img} style={{ textAlign: "center" }}>
//                     <Image
//                       src={img}
//                       alt="hotel preview"
//                       rounded
//                       style={{
//                         width: 100,
//                         height: 70,
//                         objectFit: "cover",
//                         border: formData.image_url === img ? "3px solid #007bff" : "1px solid #ccc",
//                         cursor: "pointer",
//                       }}
//                       onClick={() => setFormData((prev) => ({ ...prev, image_url: img }))}
//                     />
//                   </div>
//                 ))}
//               </div>
//               {formData.image_url && (
//                 <Form.Text className="text-success d-block mt-2">
//                   Selected: {formData.image_url}
//                 </Form.Text>
//               )}
//             </Form.Group>

//             <Button type="submit" variant="primary">
//               Add Hotel
//             </Button>
//           </Form>
//         </Card>
//       </Container>
//     </div>
//   );
// }


// HotelForm.jsx
import React, { useState } from "react";
import { Form, Button, Alert, Container, Card, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import { createHotel } from "../../services/api";

export default function HotelForm() {
  const [formData, setFormData] = useState({
    name: "",
    city: "",
    rating: 5,
    number_of_bookings: 0,
    address: "",
    image_url: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  // const [hotels, setHotels] = useState([]);

  // useEffect(() => {
  //   axios.get('http://127.0.0.1:8000/hotels/')
  //     .then(response => setHotels(response.data))
  //     .catch(err => console.error(err));
  // }, []);


  const hotelImages = [
    { name: "Hotel 1", url: "/images/Hotels/hotel1.jpg" },
    { name: "Hotel 2", url: "/images/Hotels/hotel2.jpg" },
    { name: "Hotel 3", url: "/images/Hotels/hotel3.jpg" },
    { name: "Hotel 4", url: "/images/Hotels/hotel4.jpg" },
    { name: "Hotel 5", url: "/images/Hotels/hotel5.jpg" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "rating" || name === "number_of_bookings" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createHotel(formData);
      setSuccess("Hotel added successfully!");
      setError("");
      setTimeout(() => navigate("/hotels"), 1000);
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || "Failed to add hotel. Try again.");
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <Container fluid style={{ padding: "20px" }}>
        <h2>Add New Hotel</h2>
        <Card className="p-4 stat-card">
          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>City</Form.Label>
              <Form.Control type="text" name="city" value={formData.city} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Rating (1–10)</Form.Label>
              <Form.Control type="number" name="rating" min="1" max="10" value={formData.rating} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Number of Bookings</Form.Label>
              <Form.Control type="number" name="number_of_bookings" min="0" value={formData.number_of_bookings} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control as="textarea" name="address" value={formData.address} onChange={handleChange} />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Select Hotel Image</Form.Label>
              <div className="d-flex gap-3 flex-wrap">
                {hotelImages.map((img) => (
                  <div key={img.url} style={{ textAlign: "center" }}>
                    <Image
                      src={img.url}
                      alt={img.name}
                      rounded
                      style={{
                        width: 100,
                        height: 70,
                        objectFit: "cover",
                        border: formData.image_url === img.url ? "3px solid #007bff" : "1px solid #ccc",
                        cursor: "pointer",
                      }}
                      onClick={() => setFormData((prev) => ({ ...prev, image_url: img.url }))}
                    />
                    <div style={{ fontSize: 12 }}>{img.name}</div>
                  </div>
                ))}
              </div>
              {formData.image_url && (
                <Form.Text className="text-success d-block mt-2">Selected: {formData.image_url}</Form.Text>
              )}
            </Form.Group>

            <Button type="submit" variant="primary">
              Add Hotel
            </Button>
          </Form>
        </Card>
      </Container>
    </div>
  );
}
