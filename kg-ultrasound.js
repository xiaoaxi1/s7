// 简单的超声医学影像知识图谱示例（力导向图）

const width = document.getElementById("kgContainer").clientWidth;
const height = document.getElementById("kgContainer").clientHeight;

const svg = d3
  .select("#kgContainer")
  .append("svg")
  .attr("width", width)
  .attr("height", height);

// 示例节点和关系
const graph = {
  nodes: [
    { id: "超声检查", group: "procedure" },
    { id: "肝脏", group: "organ" },
    { id: "甲状腺", group: "organ" },
    { id: "乳腺", group: "organ" },
    { id: "肿瘤", group: "lesion" },
    { id: "结节", group: "lesion" },
    { id: "良性", group: "diagnosis" },
    { id: "恶性", group: "diagnosis" },
    { id: "B 超", group: "modality" },
    { id: "彩超", group: "modality" },
  ],
  links: [
    { source: "超声检查", target: "肝脏" },
    { source: "超声检查", target: "甲状腺" },
    { source: "超声检查", target: "乳腺" },
    { source: "肝脏", target: "肿瘤" },
    { source: "甲状腺", target: "结节" },
    { source: "乳腺", target: "肿瘤" },
    { source: "肿瘤", target: "恶性" },
    { source: "结节", target: "良性" },
    { source: "超声检查", target: "B 超" },
    { source: "超声检查", target: "彩超" },
  ],
};

const color = (d) => {
  switch (d.group) {
    case "organ":
      return "#22c55e";
    case "lesion":
      return "#f97316";
    case "diagnosis":
      return "#eab308";
    case "modality":
      return "#38bdf8";
    default:
      return "#a855f7";
  }
};

const simulation = d3
  .forceSimulation(graph.nodes)
  .force(
    "link",
    d3.forceLink(graph.links).id((d) => d.id)
  )
  .force("charge", d3.forceManyBody().strength(-260))
  .force("center", d3.forceCenter(width / 2, height / 2));

const link = svg
  .append("g")
  .attr("stroke-width", 1.5)
  .selectAll("line")
  .data(graph.links)
  .enter()
  .append("line")
  .attr("class", "link");

const node = svg
  .append("g")
  .selectAll("g")
  .data(graph.nodes)
  .enter()
  .append("g")
  .attr("class", "node")
  .call(
    d3
      .drag()
      .on("start", dragstarted)
      .on("drag", dragged)
      .on("end", dragended)
  );

node
  .append("circle")
  .attr("r", 16)
  .attr("fill", (d) => color(d));

node
  .append("text")
  .attr("x", 0)
  .attr("y", 4)
  .attr("text-anchor", "middle")
  .text((d) => d.id);

// 鼠标悬停高亮相关边
node
  .on("mouseover", (event, d) => {
    link.classed("highlight", (l) => l.source.id === d.id || l.target.id === d.id);
  })
  .on("mouseout", () => {
    link.classed("highlight", false);
  });

simulation.on("tick", () => {
  link
    .attr("x1", (d) => d.source.x)
    .attr("y1", (d) => d.source.y)
    .attr("x2", (d) => d.target.x)
    .attr("y2", (d) => d.target.y);

  node.attr("transform", (d) => `translate(${d.x},${d.y})`);
});

function dragstarted(event, d) {
  if (!event.active) simulation.alphaTarget(0.3).restart();
  d.fx = d.x;
  d.fy = d.y;
}

function dragged(event, d) {
  d.fx = event.x;
  d.fy = event.y;
}

function dragended(event, d) {
  if (!event.active) simulation.alphaTarget(0);
  d.fx = null;
  d.fy = null;
}
