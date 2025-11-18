import PropTypes from "prop-types";

const card = ({ image, title, text, buttontext }) => {
  return (
    <div className="col-md-3 mb-4">
      <div className="card h-100">
        <img src={image} className="card-img-top" alt={title}></img>
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{text}</p>
        </div>
        <div className="card-footer text-center">
          <button className="btn btn-primary">{buttontext}</button>
        </div>
      </div>
    </div>
  );
};

card.PropTypes = {
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    buttontext: PropTypes.string.isRequired
};

export default card;
