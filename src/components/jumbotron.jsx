import PropTypes from "prop-types";

const Jumbotron = ({title, description, buttonText}) => (
    <div className="p-5 mb-4 bg-light rounded-3">
        <div className="container py-5">
            <h1 className="display-5 fw-bold">{title}</h1>
            <p className="col-md-8 fs-4">{description}</p>
            <button className="btn btn-primary btn-lg">{buttonText}</button>
        </div>
    </div>
);

Jumbotron.PropTypes={
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    buttonText: PropTypes.string.isRequired
};

export default Jumbotron;