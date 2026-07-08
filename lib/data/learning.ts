import { LearningTopic } from "@/types";

export const learningTopics: LearningTopic[] = [
  {
    id: "linux",
    title: "Linux",
    summary: "The filesystem, permissions, processes, and shell fluency everything else builds on.",
    resources: [
      { label: "Linux Journey", url: "https://linuxjourney.com/" },
      { label: "The Linux Command Line (free book)", url: "https://linuxcommand.org/" },
      { label: "OverTheWire: Bandit (practice)", url: "https://overthewire.org/wargames/bandit/" },
    ],
  },
  {
    id: "git",
    title: "Git",
    summary: "Branching, rebasing, and the workflows every team assumes you already know.",
    resources: [
      { label: "Git official docs", url: "https://git-scm.com/doc" },
      { label: "Learn Git Branching (interactive)", url: "https://learngitbranching.js.org/" },
      { label: "GitHub Skills courses", url: "https://skills.github.com/" },
    ],
  },
  {
    id: "python",
    title: "Python",
    summary: "Scripting for automation — the glue language of most DevOps tooling.",
    resources: [
      { label: "Automate the Boring Stuff (free)", url: "https://automatetheboringstuff.com/" },
      { label: "Real Python tutorials", url: "https://realpython.com/" },
      { label: "Python official docs", url: "https://docs.python.org/3/" },
    ],
  },
  {
    id: "docker",
    title: "Docker",
    summary: "Images, multi-stage builds, layer caching, and container internals.",
    resources: [
      { label: "Docker Get Started guide", url: "https://docs.docker.com/get-started/" },
      { label: "Play with Docker (browser labs)", url: "https://labs.play-with-docker.com/" },
      { label: "Docker official docs", url: "https://docs.docker.com/" },
    ],
  },
  {
    id: "aws",
    title: "AWS",
    summary: "Core compute, networking, storage and IAM — then the Well-Architected pillars.",
    resources: [
      { label: "AWS Skill Builder (free training)", url: "https://skillbuilder.aws/" },
      { label: "AWS Workshops (hands-on)", url: "https://workshops.aws/" },
      { label: "AWS Well-Architected Framework", url: "https://aws.amazon.com/architecture/well-architected/" },
      { label: "AWS documentation", url: "https://docs.aws.amazon.com/" },
    ],
  },
  {
    id: "terraform",
    title: "Terraform",
    summary: "Infrastructure as code — state, modules, and reusable patterns.",
    resources: [
      { label: "Terraform official tutorials", url: "https://developer.hashicorp.com/terraform/tutorials" },
      { label: "Terraform Registry (providers & modules)", url: "https://registry.terraform.io/" },
      { label: "Terraform Best Practices (community)", url: "https://www.terraform-best-practices.com/" },
    ],
  },
  {
    id: "kubernetes",
    title: "Kubernetes",
    summary: "Pods, deployments, services, ingress, then cluster architecture and networking.",
    resources: [
      { label: "Kubernetes official tutorials", url: "https://kubernetes.io/docs/tutorials/" },
      { label: "Kubernetes the Hard Way", url: "https://github.com/kelseyhightower/kubernetes-the-hard-way" },
      { label: "Killercoda (free scenarios, CKA/CKAD prep)", url: "https://killercoda.com/" },
      { label: "Kubernetes official docs", url: "https://kubernetes.io/docs/home/" },
    ],
  },
  {
    id: "ansible",
    title: "Ansible",
    summary: "Configuration management and playbooks for fleets of servers.",
    resources: [
      { label: "Ansible official docs", url: "https://docs.ansible.com/" },
      { label: "Ansible Galaxy (roles & collections)", url: "https://galaxy.ansible.com/" },
    ],
  },
  {
    id: "cicd",
    title: "CI/CD (Jenkins & GitHub Actions)",
    summary: "Pipelines, artifacts, and deployment strategies — blue/green, canary.",
    resources: [
      { label: "Jenkins Pipeline syntax", url: "https://www.jenkins.io/doc/book/pipeline/syntax/" },
      { label: "GitHub Actions docs", url: "https://docs.github.com/en/actions" },
    ],
  },
  {
    id: "monitoring",
    title: "Monitoring & Observability",
    summary: "Metrics, dashboards, logs, and alerting with Prometheus and Grafana.",
    resources: [
      { label: "Prometheus docs", url: "https://prometheus.io/docs/introduction/overview/" },
      { label: "Grafana docs", url: "https://grafana.com/docs/" },
    ],
  },
];
