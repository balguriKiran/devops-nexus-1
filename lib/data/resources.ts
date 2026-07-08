import { ResourceItem } from "@/types";

let n = 0;
const id = () => `res-${++n}`;

export const resources: ResourceItem[] = [
  // AWS
  { id: id(), category: "AWS", title: "AWS Documentation", url: "https://docs.aws.amazon.com/", description: "Official docs for every AWS service" },
  { id: id(), category: "AWS", title: "AWS Architecture Center", url: "https://aws.amazon.com/architecture/", description: "Reference architectures & diagrams" },
  { id: id(), category: "AWS", title: "AWS Well-Architected Framework", url: "https://aws.amazon.com/architecture/well-architected/", description: "The pillars interviewers expect you to know" },
  { id: id(), category: "AWS", title: "AWS Skill Builder", url: "https://skillbuilder.aws/", description: "Free official training & exam prep" },
  { id: id(), category: "AWS", title: "AWS Workshops", url: "https://workshops.aws/", description: "Hands-on guided labs" },
  { id: id(), category: "AWS", title: "AWS Console", url: "https://console.aws.amazon.com/", description: "Your account" },
  { id: id(), category: "AWS", title: "AWS Whitepapers & Guides", url: "https://aws.amazon.com/whitepapers/", description: "Deep dives on specific topics" },

  // Linux
  { id: id(), category: "Linux", title: "Linux Journey", url: "https://linuxjourney.com/", description: "Free, structured intro to Linux fundamentals" },
  { id: id(), category: "Linux", title: "The Linux Command Line (free book)", url: "https://linuxcommand.org/", description: "Shell fundamentals, written by William Shotts" },
  { id: id(), category: "Linux", title: "OverTheWire: Bandit", url: "https://overthewire.org/wargames/bandit/", description: "Learn Linux/shell by solving wargame levels" },
  { id: id(), category: "Linux", title: "Linux Foundation Training", url: "https://www.linuxfoundation.org/training", description: "Official Linux & cloud-native courses" },

  // Docker
  { id: id(), category: "Docker", title: "Docker Docs", url: "https://docs.docker.com/", description: "Official documentation" },
  { id: id(), category: "Docker", title: "Docker Get Started Guide", url: "https://docs.docker.com/get-started/", description: "First image, first container" },
  { id: id(), category: "Docker", title: "Play with Docker", url: "https://labs.play-with-docker.com/", description: "Free browser-based Docker playground" },
  { id: id(), category: "Docker", title: "Docker Hub", url: "https://hub.docker.com/", description: "Public image registry" },

  // Terraform
  { id: id(), category: "Terraform", title: "Terraform Docs", url: "https://developer.hashicorp.com/terraform", description: "Official documentation" },
  { id: id(), category: "Terraform", title: "Terraform Tutorials", url: "https://developer.hashicorp.com/terraform/tutorials", description: "Guided, hands-on tutorials" },
  { id: id(), category: "Terraform", title: "Terraform Registry", url: "https://registry.terraform.io/", description: "Providers & modules" },
  { id: id(), category: "Terraform", title: "Terraform Best Practices", url: "https://www.terraform-best-practices.com/", description: "Community style guide" },

  // Ansible
  { id: id(), category: "Ansible", title: "Ansible Docs", url: "https://docs.ansible.com/", description: "Official documentation" },
  { id: id(), category: "Ansible", title: "Ansible Galaxy", url: "https://galaxy.ansible.com/", description: "Reusable roles & collections" },

  // Python
  { id: id(), category: "Python", title: "Python Docs", url: "https://docs.python.org/3/", description: "Official language reference" },
  { id: id(), category: "Python", title: "Automate the Boring Stuff", url: "https://automatetheboringstuff.com/", description: "Free, practical, scripting-focused" },
  { id: id(), category: "Python", title: "Real Python", url: "https://realpython.com/", description: "Tutorials for every level" },

  // Kubernetes
  { id: id(), category: "Kubernetes", title: "Kubernetes Docs", url: "https://kubernetes.io/docs/home/", description: "Official documentation" },
  { id: id(), category: "Kubernetes", title: "Kubernetes Tutorials", url: "https://kubernetes.io/docs/tutorials/", description: "Official interactive tutorials" },
  { id: id(), category: "Kubernetes", title: "Kubernetes the Hard Way", url: "https://github.com/kelseyhightower/kubernetes-the-hard-way", description: "Build a cluster from scratch to really understand it" },
  { id: id(), category: "Kubernetes", title: "Killercoda", url: "https://killercoda.com/", description: "Free interactive Kubernetes scenarios & CKA/CKAD prep" },
  { id: id(), category: "Kubernetes", title: "Play with Kubernetes", url: "https://labs.play-with-k8s.com/", description: "Free browser-based cluster playground" },

  // Git
  { id: id(), category: "Git", title: "Git Docs", url: "https://git-scm.com/doc", description: "Official documentation" },
  { id: id(), category: "Git", title: "Learn Git Branching", url: "https://learngitbranching.js.org/", description: "Visual, interactive branching practice" },
  { id: id(), category: "Git", title: "GitHub Skills", url: "https://skills.github.com/", description: "Hands-on GitHub/Actions courses" },

  // Jenkins & CI/CD
  { id: id(), category: "CI/CD", title: "Jenkins Docs", url: "https://www.jenkins.io/doc/", description: "Official documentation" },
  { id: id(), category: "CI/CD", title: "Jenkins Pipeline Syntax", url: "https://www.jenkins.io/doc/book/pipeline/syntax/", description: "Declarative & scripted pipeline reference" },
  { id: id(), category: "CI/CD", title: "GitHub Actions Docs", url: "https://docs.github.com/en/actions", description: "Official documentation" },

  // Monitoring
  { id: id(), category: "Monitoring", title: "Prometheus Docs", url: "https://prometheus.io/docs/introduction/overview/", description: "Metrics & alerting" },
  { id: id(), category: "Monitoring", title: "Grafana Docs", url: "https://grafana.com/docs/", description: "Dashboards & visualization" },
  { id: id(), category: "Monitoring", title: "Elastic (ELK) Docs", url: "https://www.elastic.co/guide/", description: "Logging & search stack" },

  // Career
  { id: id(), category: "Career", title: "roadmap.sh — DevOps", url: "https://roadmap.sh/devops", description: "Community-maintained skill roadmap" },
  { id: id(), category: "Career", title: "roadmap.sh — SRE", url: "https://roadmap.sh/sre", description: "SRE-specific path" },
  { id: id(), category: "Career", title: "Exponent — System Design", url: "https://www.tryexponent.com/", description: "Interview prep resources" },
];
