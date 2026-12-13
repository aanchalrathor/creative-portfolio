import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Layers, CheckCircle2 } from "lucide-react";
import SafeImage from "./SafeImage";

function ProjectModal({ project, onClose, onDiscuss }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X size={20} />
            </button>

            <div className="modal-visual">
              <SafeImage
                src={project.image}
                alt={`${project.name} preview`}
                className="modal-image"
                loading="eager"
                fallback={
                  <div className="modal-image-fallback" aria-hidden="true">
                    <Layers size={42} strokeWidth={1.25} />
                    <span>PROJECT {project.number}</span>
                  </div>
                }
              />
              <div className="modal-visual-overlay">
                <span className="modal-badge">
                  PROJECT {project.number} · {project.scope}
                </span>
              </div>
            </div>

            <div className="modal-body">
              <p className="project-category">{project.category}</p>
              <h3 id="project-modal-title">{project.name}</h3>
              <p className="modal-description">{project.description}</p>

              <div className="modal-highlights">
                <h4>Key Highlights</h4>
                <ul>
                  {project.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-tech-list">
                {project.techList.map((tech) => (
                  <span key={tech} className="modal-tech-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onDiscuss(project.name)}
                >
                  Discuss This Project <ArrowUpRight size={18} />
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={onClose}
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;

