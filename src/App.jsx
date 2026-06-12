import React, { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { FaPlus, FaTrash } from "react-icons/fa";
import "./App.css";
import seuCV from "./assets/seuCV.png";

function App() {
  const [cvLanguage, setCvLanguage] = useState("pt");
  const [selectedTemplate, setSelectedTemplate] = useState("classic");
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const [formData, setFormData] = useState({
    nome: "JOÃO DE DEUS CHICHAVA JÚNIOR",
    titulo: "WEB & MOBILE DEVELOPER",
    telefone: "+258 844231316",
    email: "joaodedeuschchavajunior@gmail.com",
    endereco: "Matola, Maputo. Moçambique",
    summary_en:
      "Web and Mobile Developer with over 3 years of experience in creating digital solutions. Founder of Moto Assistentes, an IT assistance platform. Passionate about technology and innovation.",
    summary_pt:
      "Desenvolvedor web e mobile com mais de 3 anos de experiência em criação de soluções digitais. Fundador da Moto Assistentes, plataforma de assistência em TI. Apaixonado por tecnologia e inovação.",
    experienciaLista: [
      "Front Back-end, Mobile Development.",
      "Creativity",
      "API Integration",
      "Testing and Debugging",
    ],
    experienciaJob: {
      titulo: "Moz Assistentes",
      empresa: "Moz - Mozambique",
      periodo: "2023 - actually",
      descricao_en:
        "I am founder and web design of Moto Assistentes that is a platform of people assistance in IT. We sell, fix and teach all about informatic.",
      descricao_pt:
        "Sou fundador e web design da Moz Assistentes, uma plataforma de assistência em TI. Vendemos, reparamos e ensinamos tudo sobre informática.",
    },
    educacao: [
      {
        instituicao: "IFP - MATOLA",
        grau: "Bachelor of Pedagogy",
        periodo: "2018 - 2021",
      },
      {
        instituicao: "UNIVERSIDADE PEDAGÓGICA DE MAPUTO",
        grau: "Degree in IT",
        periodo: "2020 - 2025",
      },
    ],
    linguagens: ["English", "Português", "Xichangana"],
    habilidades: [
      {
        skill: "Python and Mysql",
        descricao: "IA e Banco de Dados",
        percentual: "93%",
      },
      {
        skill: "JavaScript and PHP",
        descricao: "Web e Mobile",
        percentual: "95%",
      },
    ],
    keySkills: ["React", "Node.js", "Flutter", "API Rest", "MySQL", "Git"],
    projects: [
      {
        nome_en: "Moto Assistentes Platform",
        nome_pt: "Plataforma Moz Assistentes",
        descricao_en:
          "IT assistance platform with sales, repairs and teaching.",
        descricao_pt:
          "Plataforma de assistência em TI com vendas, reparações e ensino.",
      },
      {
        nome_en: "E-commerce App",
        nome_pt: "App de E-commerce",
        descricao_en: "Mobile application for selling electronic products.",
        descricao_pt: "Aplicativo mobile para venda de produtos eletrônicos.",
      },
    ],
    certifications: [
      {
        nome_en: "Certified JavaScript Developer",
        nome_pt: "Desenvolvedor JavaScript Certificado",
        emissor_en: "Alura",
        emissor_pt: "Alura",
        ano: "2022",
      },
      {
        nome_en: "Flutter Bootcamp",
        nome_pt: "Flutter Bootcamp",
        emissor_en: "Udemy",
        emissor_pt: "Udemy",
        ano: "2023",
      },
    ],
  });

  // Handlers (mantidos iguais)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleListChange = (section, index, value) => {
    setFormData((prev) => {
      const newList = [...prev[section]];
      newList[index] = value;
      return { ...prev, [section]: newList };
    });
  };

  const addListItem = (section, initialValue = "") => {
    setFormData((prev) => ({
      ...prev,
      [section]: [...prev[section], initialValue],
    }));
  };

  const removeListItem = (section, index) => {
    setFormData((prev) => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index),
    }));
  };

  const handleJobChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      experienciaJob: { ...prev.experienciaJob, [field]: value },
    }));
  };

  const handleEducacaoChange = (index, field, value) => {
    setFormData((prev) => {
      const newEducacao = [...prev.educacao];
      newEducacao[index][field] = value;
      return { ...prev, educacao: newEducacao };
    });
  };

  const addEducacao = () => {
    setFormData((prev) => ({
      ...prev,
      educacao: [...prev.educacao, { instituicao: "", grau: "", periodo: "" }],
    }));
  };

  const removeEducacao = (index) => {
    setFormData((prev) => ({
      ...prev,
      educacao: prev.educacao.filter((_, i) => i !== index),
    }));
  };

  const handleHabilidadeChange = (index, field, value) => {
    setFormData((prev) => {
      const newHabilidades = [...prev.habilidades];
      newHabilidades[index][field] = value;
      return { ...prev, habilidades: newHabilidades };
    });
  };

  const addHabilidade = () => {
    setFormData((prev) => ({
      ...prev,
      habilidades: [
        ...prev.habilidades,
        { skill: "", descricao: "", percentual: "" },
      ],
    }));
  };

  const removeHabilidade = (index) => {
    setFormData((prev) => ({
      ...prev,
      habilidades: prev.habilidades.filter((_, i) => i !== index),
    }));
  };

  const handleProjectChange = (index, field, value) => {
    setFormData((prev) => {
      const newProjects = [...prev.projects];
      newProjects[index][field] = value;
      return { ...prev, projects: newProjects };
    });
  };

  const addProject = () => {
    setFormData((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        { nome_en: "", nome_pt: "", descricao_en: "", descricao_pt: "" },
      ],
    }));
  };

  const removeProject = (index) => {
    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  const handleCertChange = (index, field, value) => {
    setFormData((prev) => {
      const newCerts = [...prev.certifications];
      newCerts[index][field] = value;
      return { ...prev, certifications: newCerts };
    });
  };

  const addCert = () => {
    setFormData((prev) => ({
      ...prev,
      certifications: [
        ...prev.certifications,
        { nome_en: "", nome_pt: "", emissor_en: "", emissor_pt: "", ano: "" },
      ],
    }));
  };

  const removeCert = (index) => {
    setFormData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== index),
    }));
  };

  const previewRef = useRef();


const downloadPDF = async () => {
  const element = previewRef.current;
  if (!element) return;

  setIsGeneratingPDF(true);

  try {
    // Clona o elemento
    const clone = element.cloneNode(true);
    clone.classList.add('pdf-export');

    // Fixa largura exata de A4 (210mm -> 794px)
    clone.style.width = '794px';
    clone.style.position = 'absolute';
    clone.style.left = '-9999px';
    clone.style.top = '0';
    clone.style.visibility = 'visible';
    clone.style.backgroundColor = '#ffffff';
    clone.style.margin = '0';
    clone.style.padding = '20px 30px';
    clone.style.boxSizing = 'border-box';
    clone.style.fontFamily = "'Times New Roman', Times, serif";
    clone.style.fontSize = '12pt';
    clone.style.lineHeight = '1.5';
    clone.style.color = '#000';

    // Função para substituir textos problemáticos (ícones, bullets)
    const replaceProblematicChars = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent = node.textContent
          .replace(/[▹►•]/g, '- ')   // substitui por traço
          .replace(/[]/g, '')         // remove círculos vazados
          .replace(/\s{2,}/g, ' ')      // remove espaços duplicados
          .trim();
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        // Remove pseudo-elementos via CSS inline
        if (node.tagName === 'LI') {
          node.style.listStyle = 'none';
          node.style.paddingLeft = '0';
          // Remove o before se existir
          const before = window.getComputedStyle(node, '::before').content;
          if (before && before !== 'none') {
            // adiciona um texto alternativo
            const marker = document.createTextNode('- ');
            node.insertBefore(marker, node.firstChild);
          }
        }
        // Recursivamente processa filhos
        node.childNodes.forEach(replaceProblematicChars);
      }
    };

    replaceProblematicChars(clone);

    // Remove completamente os pseudo-elementos via CSS inline
    const style = document.createElement('style');
    style.textContent = `
      .pdf-export *::before, .pdf-export *::after {
        content: none !important;
        display: none !important;
      }
      .pdf-export li {
        list-style: none !important;
        padding-left: 0 !important;
      }
    `;
    clone.appendChild(style);

    // Aplica estilos inline adicionais nos elementos principais
    const applyStyles = (selector, styles) => {
      const elements = clone.querySelectorAll(selector);
      elements.forEach(el => Object.assign(el.style, styles));
    };

    applyStyles('.cv-header', {
      display: 'flex',
      justifyContent: 'space-between',
      borderBottom: '1px solid #000',
      paddingBottom: '10px',
      marginBottom: '14px',
      flexWrap: 'wrap',
      gap: '15px'
    });
    applyStyles('.cv-nome-titulo h1', {
      fontSize: '18pt',
      fontWeight: '700',
      margin: '0 0 4px 0'
    });
    applyStyles('.cv-nome-titulo h2', {
      fontSize: '13pt',
      fontWeight: '500',
      margin: '0',
      color: '#2a9d8f'
    });
    applyStyles('.cv-contato', { textAlign: 'right', background: 'none', padding: '0' });
    applyStyles('.cv-contato h3', { fontSize: '11pt', fontWeight: '600', margin: '0 0 4px 0', textTransform: 'uppercase' });
    applyStyles('.cv-contato p', { fontSize: '10pt', margin: '2px 0' });
    applyStyles('.cv-section', { marginBottom: '14px' });
    applyStyles('.cv-section h3', {
      fontSize: '13pt',
      fontWeight: '600',
      borderBottom: '1px solid #000',
      paddingBottom: '3px',
      marginBottom: '8px',
      textTransform: 'uppercase'
    });
    applyStyles('.cv-section h4', { fontSize: '11pt', fontWeight: '600', margin: '5px 0 2px' });
    applyStyles('.cv-section p, .cv-section li', { fontSize: '11pt', lineHeight: '1.5', marginBottom: '4px' });
    applyStyles('.skills-list', { display: 'flex', flexWrap: 'wrap', gap: '6px', padding: '0', listStyle: 'none' });
    applyStyles('.skills-list li', { background: '#f0f0f0', padding: '2px 8px', borderRadius: '20px', fontSize: '10pt' });
    applyStyles('.cv-tabela', { width: '100%', borderCollapse: 'collapse' });
    applyStyles('.cv-tabela th, .cv-tabela td', { border: '1px solid #ccc', padding: '4px 6px', fontSize: '10pt', textAlign: 'left' });

    document.body.appendChild(clone);
    await new Promise(r => setTimeout(r, 50));

    const canvas = await html2canvas(clone, {
      scale: 2.5,
      useCORS: true,
      backgroundColor: '#ffffff',
      windowWidth: 794,
    });

    document.body.removeChild(clone);

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');

    const pageWidth = 210;   // mm
    const pageHeight = 297;  // mm
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let position = 0;
    let heightLeft = imgHeight;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position -= pageHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`cv_${cvLanguage}_${selectedTemplate}.pdf`);
  } catch (error) {
    console.error('Erro ao gerar PDF:', error);
    alert('Erro ao gerar PDF. Tente novamente.');
  } finally {
    setIsGeneratingPDF(false);
  }
};
  // Textos dos cabeçalhos
  const headings = {
    en: {
      contact: "Contact",
      summary: "Professional Summary",
      experience: "Experience",
      workExperience: "Work Experience",
      education: "Education",
      languages: "Languages",
      skillsTable: "Skills Summary",
      keySkills: "Key Skills",
      projects: "Projects",
      certifications: "Certifications",
    },
    pt: {
      contact: "Contacto",
      summary: "Resumo Profissional",
      experience: "Experiência",
      workExperience: "Experiência Profissional",
      education: "Educação",
      languages: "Idiomas",
      skillsTable: "Resumo de Habilidades",
      keySkills: "Principais Competências",
      projects: "Projetos",
      certifications: "Certificações",
    },
  };

  const h = headings[cvLanguage];

  const hasSummary = formData[`summary_${cvLanguage}`]?.trim() !== "";
  const hasKeySkills = formData.keySkills.length > 0;
  const hasExperienceList = formData.experienciaLista.length > 0;
  const hasWorkExperience =
    formData.experienciaJob[`descricao_${cvLanguage}`]?.trim() !== "";
  const hasProjects = formData.projects.length > 0;
  const hasEducation = formData.educacao.length > 0;
  const hasCertifications = formData.certifications.length > 0;
  const hasLanguages = formData.linguagens.length > 0;
  const hasSkillsTable = formData.habilidades.length > 0;

  return (
    <div className="app-container">
      <div className="main-content">
        <div className="form-container">
          <h1>
            <img src={seuCV} width="200" height="200" alt="seuCV" />
          </h1>
          <h2>Seus Dados</h2>
          <form>
            {/* Dados Pessoais */}
            <section>
              <h3>Dados Pessoais</h3>
              <label>Nome:</label>
              <input
                name="nome"
                value={formData.nome}
                onChange={handleChange}
              />
              <label>Título:</label>
              <input
                name="titulo"
                value={formData.titulo}
                onChange={handleChange}
              />
              <label>Telefone:</label>
              <input
                name="telefone"
                value={formData.telefone}
                onChange={handleChange}
              />
              <label>Email:</label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              <label>Endereço:</label>
              <input
                name="endereco"
                value={formData.endereco}
                onChange={handleChange}
              />
            </section>

            {/* Resumo Profissional */}
            <section>
              <h3>Resumo Profissional</h3>
              <label>Inglês:</label>
              <textarea
                name="summary_en"
                value={formData.summary_en}
                onChange={handleChange}
                rows="2"
              />
              <label>Português:</label>
              <textarea
                name="summary_pt"
                value={formData.summary_pt}
                onChange={handleChange}
                rows="2"
              />
            </section>

            {/* Lista de Experiências */}
            <section>
              <h3>Experiências (marcadores)</h3>
              {formData.experienciaLista.map((item, idx) => (
                <div key={idx} className="list-item">
                  <input
                    value={item}
                    onChange={(e) =>
                      handleListChange("experienciaLista", idx, e.target.value)
                    }
                  />
                  <button
                    type="button"
                    onClick={() => removeListItem("experienciaLista", idx)}
                    aria-label="Remover item"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  addListItem("experienciaLista", "Nova experiência")
                }
              >
                <FaPlus /> Adicionar
              </button>
            </section>

            {/* Experiência de Trabalho */}
            <section>
              <h3>Experiência de Trabalho (principal)</h3>
              <label>Título do cargo:</label>
              <input
                value={formData.experienciaJob.titulo}
                onChange={(e) => handleJobChange("titulo", e.target.value)}
              />
              <label>Empresa / Local:</label>
              <input
                value={formData.experienciaJob.empresa}
                onChange={(e) => handleJobChange("empresa", e.target.value)}
              />
              <label>Período:</label>
              <input
                value={formData.experienciaJob.periodo}
                onChange={(e) => handleJobChange("periodo", e.target.value)}
              />
              <label>Descrição (Inglês):</label>
              <textarea
                value={formData.experienciaJob.descricao_en}
                onChange={(e) =>
                  handleJobChange("descricao_en", e.target.value)
                }
                rows="2"
              />
              <label>Descrição (Português):</label>
              <textarea
                value={formData.experienciaJob.descricao_pt}
                onChange={(e) =>
                  handleJobChange("descricao_pt", e.target.value)
                }
                rows="2"
              />
            </section>

            {/* Educação */}
            <section>
              <h3>Educação</h3>
              {formData.educacao.map((item, idx) => (
                <div key={idx} className="educacao-item">
                  <input
                    placeholder="Instituição"
                    value={item.instituicao}
                    onChange={(e) =>
                      handleEducacaoChange(idx, "instituicao", e.target.value)
                    }
                  />
                  <input
                    placeholder="Grau"
                    value={item.grau}
                    onChange={(e) =>
                      handleEducacaoChange(idx, "grau", e.target.value)
                    }
                  />
                  <input
                    placeholder="Período"
                    value={item.periodo}
                    onChange={(e) =>
                      handleEducacaoChange(idx, "periodo", e.target.value)
                    }
                  />
                  <button
                    type="button"
                    onClick={() => removeEducacao(idx)}
                    aria-label="Remover educação"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
              <button type="button" onClick={addEducacao}>
                <FaPlus /> Adicionar Educação
              </button>
            </section>

            {/* Idiomas */}
            <section>
              <h3>Idiomas</h3>
              {formData.linguagens.map((item, idx) => (
                <div key={idx} className="list-item">
                  <input
                    value={item}
                    onChange={(e) =>
                      handleListChange("linguagens", idx, e.target.value)
                    }
                  />
                  <button
                    type="button"
                    onClick={() => removeListItem("linguagens", idx)}
                    aria-label="Remover idioma"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addListItem("linguagens", "Novo idioma")}
              >
                <FaPlus /> Adicionar Idioma
              </button>
            </section>

            {/* Habilidades (tabela) */}
            <section>
              <h3>Habilidades (tabela)</h3>
              <div className="habilidades-header">
                <span>Skill</span>
                <span>Descrição</span>
                <span>Percentual</span>
                <span></span>
              </div>
              {formData.habilidades.map((item, idx) => (
                <div key={idx} className="habilidades-row">
                  <input
                    value={item.skill}
                    onChange={(e) =>
                      handleHabilidadeChange(idx, "skill", e.target.value)
                    }
                  />
                  <input
                    value={item.descricao}
                    onChange={(e) =>
                      handleHabilidadeChange(idx, "descricao", e.target.value)
                    }
                  />
                  <input
                    value={item.percentual}
                    onChange={(e) =>
                      handleHabilidadeChange(idx, "percentual", e.target.value)
                    }
                  />
                  <button
                    type="button"
                    onClick={() => removeHabilidade(idx)}
                    aria-label="Remover habilidade"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
              <button type="button" onClick={addHabilidade}>
                <FaPlus /> Adicionar Habilidade
              </button>
            </section>

            {/* Principais Competências */}
            <section>
              <h3>Principais Competências</h3>
              {formData.keySkills.map((item, idx) => (
                <div key={idx} className="list-item">
                  <input
                    value={item}
                    onChange={(e) =>
                      handleListChange("keySkills", idx, e.target.value)
                    }
                  />
                  <button
                    type="button"
                    onClick={() => removeListItem("keySkills", idx)}
                    aria-label="Remover competência"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addListItem("keySkills", "Nova competência")}
              >
                <FaPlus /> Adicionar Competência
              </button>
            </section>

            {/* Projetos */}
            <section>
              <h3>Projetos</h3>
              {formData.projects.map((item, idx) => (
                <div key={idx} className="projeto-item">
                  <input
                    placeholder="Nome (Inglês)"
                    value={item.nome_en}
                    onChange={(e) =>
                      handleProjectChange(idx, "nome_en", e.target.value)
                    }
                  />
                  <input
                    placeholder="Nome (Português)"
                    value={item.nome_pt}
                    onChange={(e) =>
                      handleProjectChange(idx, "nome_pt", e.target.value)
                    }
                  />
                  <input
                    placeholder="Descrição (Inglês)"
                    value={item.descricao_en}
                    onChange={(e) =>
                      handleProjectChange(idx, "descricao_en", e.target.value)
                    }
                  />
                  <input
                    placeholder="Descrição (Português)"
                    value={item.descricao_pt}
                    onChange={(e) =>
                      handleProjectChange(idx, "descricao_pt", e.target.value)
                    }
                  />
                  <button
                    type="button"
                    onClick={() => removeProject(idx)}
                    aria-label="Remover projeto"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
              <button type="button" onClick={addProject}>
                <FaPlus /> Adicionar Projeto
              </button>
            </section>

            {/* Certificações */}
            <section>
              <h3>Certificações</h3>
              {formData.certifications.map((item, idx) => (
                <div key={idx} className="cert-item">
                  <input
                    placeholder="Nome (Inglês)"
                    value={item.nome_en}
                    onChange={(e) =>
                      handleCertChange(idx, "nome_en", e.target.value)
                    }
                  />
                  <input
                    placeholder="Nome (Português)"
                    value={item.nome_pt}
                    onChange={(e) =>
                      handleCertChange(idx, "nome_pt", e.target.value)
                    }
                  />
                  <input
                    placeholder="Emissor (Inglês)"
                    value={item.emissor_en}
                    onChange={(e) =>
                      handleCertChange(idx, "emissor_en", e.target.value)
                    }
                  />
                  <input
                    placeholder="Emissor (Português)"
                    value={item.emissor_pt}
                    onChange={(e) =>
                      handleCertChange(idx, "emissor_pt", e.target.value)
                    }
                  />
                  <input
                    placeholder="Ano"
                    value={item.ano}
                    onChange={(e) =>
                      handleCertChange(idx, "ano", e.target.value)
                    }
                  />
                  <button
                    type="button"
                    onClick={() => removeCert(idx)}
                    aria-label="Remover certificação"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
              <button type="button" onClick={addCert}>
                <FaPlus /> Adicionar Certificação
              </button>
            </section>
          </form>
        </div>

        <div className="preview-container">
          <h2>Pré-visualização do CV</h2>
          <div className="preview-controls">
            <div className="language-selector">
              <label>Idioma do CV:</label>
              <select
                value={cvLanguage}
                onChange={(e) => setCvLanguage(e.target.value)}
              >
                <option value="en">English</option>
                <option value="pt">Português</option>
              </select>
            </div>
            <div className="template-selector">
              <label className="modelo">Modelo:</label>
              <select
                className="template-selector"
                value={selectedTemplate}
                onChange={(e) => setSelectedTemplate(e.target.value)}
              >
                <option value="classic">Clássico</option>
                <option value="modern">Moderno</option>
                <option value="minimal">Minimalista</option>
              </select>
            </div>
            <button className="baixar" onClick={downloadPDF} disabled={isGeneratingPDF}>
              {isGeneratingPDF ? "Gerando PDF..." : "Baixar CV (PDF)"}
            </button>
          </div>
          <div
            className={`cv-preview template-${selectedTemplate}`}
            ref={previewRef}
          >
            {/* Header - sempre visível */}
            <div className="cv-header">
              <div className="cv-nome-titulo">
                <h1>{formData.nome}</h1>
                <h2>{formData.titulo}</h2>
              </div>
              <div className="cv-contato">
                <h3>{h.contact}</h3>
                <p>{formData.telefone}</p>
                <p>{formData.email}</p>
                <p>{formData.endereco}</p>
              </div>
            </div>

            {/* Seções condicionais */}
            {hasSummary && (
              <div className="cv-section">
                <h3>{h.summary}</h3>
                <p>{formData[`summary_${cvLanguage}`]}</p>
              </div>
            )}

            {hasKeySkills && (
              <div className="cv-section">
                <h3>{h.keySkills}</h3>
                <ul className="skills-list">
                  {formData.keySkills.map((skill, idx) => (
                    <li key={idx}>{skill}</li>
                  ))}
                </ul>
              </div>
            )}

            {hasExperienceList && (
              <div className="cv-section">
                <h3>{h.experience}</h3>
                <ul>
                  {formData.experienciaLista.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {hasWorkExperience && (
              <div className="cv-section">
                <h3>{h.workExperience}</h3>
                <div className="cv-job">
                  <h4>{formData.experienciaJob.titulo}</h4>
                  <p className="cv-empresa">
                    {formData.experienciaJob.empresa} |{" "}
                    {formData.experienciaJob.periodo}
                  </p>
                  <p>{formData.experienciaJob[`descricao_${cvLanguage}`]}</p>
                </div>
              </div>
            )}

            {hasProjects && (
              <div className="cv-section">
                <h3>{h.projects}</h3>
                {formData.projects.map((proj, idx) => (
                  <div key={idx} className="cv-project">
                    <h4>{proj[`nome_${cvLanguage}`]}</h4>
                    <p>{proj[`descricao_${cvLanguage}`]}</p>
                  </div>
                ))}
              </div>
            )}

            {hasEducation && (
              <div className="cv-section">
                <h3>{h.education}</h3>
                {formData.educacao.map((item, idx) => (
                  <div key={idx} className="cv-educacao-item">
                    <p>
                      <strong>{item.instituicao}</strong> - {item.grau}
                    </p>
                    <p>{item.periodo}</p>
                  </div>
                ))}
              </div>
            )}

            {hasCertifications && (
              <div className="cv-section">
                <h3>{h.certifications}</h3>
                <ul>
                  {formData.certifications.map((cert, idx) => (
                    <li key={idx}>
                      {cert[`nome_${cvLanguage}`]} -{" "}
                      {cert[`emissor_${cvLanguage}`]} ({cert.ano})
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {hasLanguages && (
              <div className="cv-section">
                <h3>{h.languages}</h3>
                <ul>
                  {formData.linguagens.map((lang, idx) => (
                    <li key={idx}>{lang}</li>
                  ))}
                </ul>
              </div>
            )}

            {hasSkillsTable && (
              <div className="cv-section">
                <h3>{h.skillsTable}</h3>
                <table className="cv-tabela">
                  <thead>
                    <tr>
                      <th>Skills</th>
                      <th>Descrição</th>
                      <th>Percentagem</th>
                    </tr>
                  </thead>
                  <tbody>
                    {formData.habilidades.map((item, idx) => (
                      <tr key={idx}>
                        <td>{item.skill}</td>
                        <td>{item.descricao}</td>
                        <td>{item.percentual}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Rodapé */}
      <footer className="app-footer">
        <p>
          &copy; {new Date().getFullYear()} seuCV. Todos os direitos reservados.
        </p>
        <p>
          Apoie este projeto para que se torne realidade: faça uma doação no m-pesa para {" 844231316 "} ou entre em contato via email:
          <a className="cor" href="mailto:joaodedeuschchavajunior@gmail.com">
            joaodedeuschchavajunior@gmail.com
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;