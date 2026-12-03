import { Card, Button, Image } from "react-bootstrap";
import Ratio from "react-bootstrap/Ratio";

const InfoCard = (props) => {
  const {
    title,
    body,
    image,
    imageAlt,
    cover,
    technologies,
    buttonText,
    buttonPath,
    buttonText2,
    buttonPath2,
  } = props;
  return (
    <Card bg="dark" text="white" as="article">
      {cover ? (
        <div className={`project-cover project-cover-${cover.theme}`}>
          <span className="cover-type">{cover.type}</span>
          <span className="cover-title">{cover.title}</span>
          <span className="cover-subtitle">{cover.subtitle}</span>
        </div>
      ) : image && imageAlt ? (
        <Ratio aspectRatio={2 / 3}>
          <Image className="card-image" src={`${image}`} alt={imageAlt}></Image>
        </Ratio>
      ) : null}
      <Card.Title className="card-title" as="h3">{title}</Card.Title>
      <Card.Body className="card-body">
        <p>{body}</p>
        {technologies && <p className="project-technologies">{technologies.join(" · ")}</p>}
      </Card.Body>
      <div className="card-buttons">
        {buttonText && buttonPath ? (
          <Button
            className="card-button"
            href={`${buttonPath}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`${buttonText} for ${title}`}
            variant="light"
            size="sm"
          >
            {buttonText}
          </Button>
        ) : null}
        {buttonText2 && buttonPath2 ? (
          <Button
            className="card-button card-button-last"
            href={`${buttonPath2}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`${buttonText2} for ${title}`}
            variant="light"
            size="sm"
          >
            {buttonText2}
          </Button>
        ) : null}
      </div>
    </Card>
  );
};

export default InfoCard;
