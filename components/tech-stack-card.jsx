import Image from "next/image";

const techStack = {
  "Programming Languages": [
    { name: "Python", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Programming-Languages%5CPython.webp" },
    { name: "TypeScript", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Programming-Languages%5CTypeScript.webp" },
    { name: "JavaScript", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Programming-Languages%5CJavaScript.webp" },
  ],
  "Backend Frameworks": [
    { name: "FastAPI", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Backend%5CFastAPI.webp" },
    { name: "Flask", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Backend%5CFlask.webp" },
    { name: "Django", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Backend%5CDjango.webp" },
    { name: "NestJS", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Backend%5CNestJS.webp" },
    { name: "Node.js", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Backend%5CNodeJS.webp" },
    { name: "Express.js", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Backend%5CExppressJS.webp" },
    { name: "Remotion", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Backend%5CRemotion.webp" },
  ],
  "AI Engineering & LLM": [
    { name: "TensorFlow", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/AI-LLM%5CTensorFlow.webp" },
    { name: "PyTorch", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/AI-LLM%5CPyTorch.webp" },
    { name: "OpenAI", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/AI-LLM%5COpenAI-GPT-Whisper.webp" },
    { name: "Gemini", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/AI-LLM%5CGemini-Gemma.webp" },
    { name: "HuggingFace", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/AI-LLM%5CHuggingFace.webp" },
    { name: "LangChain", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/AI-LLM%5CLangChain.webp" },
    { name: "Ollama", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/AI-LLM%5COllama.webp" },
    { name: "OpenCV", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/AI-LLM%5COpenCV.webp" },
    // { name: "YOLO", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/AI-LLM%5CUltralytics-YOLO.webp" },
  ],
  "Cloud": [
    { name: "AWS", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Cloud%5CAmazon-Web-Services-AWS.webp" },
    { name: "Azure", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Cloud%5CMS-Azure.webp" },
    { name: "GCP", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Cloud%5CGCP-Google-Cloud-Platform.webp" },
    { name: "Heroku", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Cloud%5CHeroku.webp" },
  ],
  "DevOps & Infra": [
    { name: "Docker", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/DevOps%5CDocker.webp" },
    { name: "Kubernetes", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/DevOps%5CKubernetes's-K8.webp" },
  //   { name: "GitHub Actions", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/DevOps%5CGitHub-Actions.webp" },
  //   { name: "RabbitMQ", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/DevOps%5CRabbitMQ.webp" },
  //   { name: "Prometheus", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/DevOps%5CPrometheus.webp" },
  //   { name: "Terraform", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/DevOps%5CTerraform.webp" },
  //   { name: "Cloudflare", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/DevOps%5CCloudflare.webp" },
  //   { name: "Workers", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/DevOps%5CWorkers.webp" },
  //   { name: "Nginx", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/DevOps%5CNginx.webp" },
  //   { name: "Kafka", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/DevOps%5CKafka.webp" },
  ],
  "Databases": [
    { name: "PostgreSQL", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Database%5CPostgreSQL.webp" },
    { name: "MongoDB", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Database%5CMongoDB.webp" },
    { name: "MySQL", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Database%5CMySQL.webp" },
    { name: "Firebase", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Database%5CFirebase.webp" },
    { name: "Supabase", src: "https://pub-dad81fab22374f8d9876aa00f95e9802.r2.dev/Tech-Stack/Database%5CSupabase.webp" },
  ],
};

export default function TechStackCard() {
  return (
    <div className="w-full flex p-2 justify-center">
      <div className="w-full max-w-[1240px] p-2 rounded-2xl relative">
        {/* Glass background */}
        <div className="absolute inset-0 rounded-2xl bg-white/[0.02] backdrop-blur-sm border border-white/[0.08]">
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 p-3 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 md:gap-y-12">
            {Object.entries(techStack).map(([category, technologies]) => (
              <div key={category} className="flex flex-col gap-3 items-start">
                <h3 className="justify-start text-white text-[24px] font-semibold">
                  {category}
                </h3>
                <div className="flex flex-wrap items-start gap-3">
                  {technologies.map((tech) => (
                    <Image
                      key={tech.name}
                      alt={tech.name}
                      draggable={false}
                      loading="lazy"
                      width={52}
                      height={52}
                      src={tech.src}
                      className="rounded-[10px] border border-white/[0.08]"
                      style={{
                        width: "clamp(32px, 5.5vw, 52px)",
                        height: "clamp(32px, 5.5vw, 52px)",
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
