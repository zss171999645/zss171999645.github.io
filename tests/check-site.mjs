import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = resolve(root, "index.html");
const stylesheetPath = resolve(root, "stylesheet.css");
const geoweavePaperPath = resolve(root, "assets/papers/siggraph-asia-2026-geoweave.pdf");
const tvcgPaperPath = resolve(root, "assets/papers/tvcg-2026-initialize-to-generalize.pdf");
const dsdPaperPath = resolve(root, "assets/papers/icme-2026-dsd.pdf");

assert.ok(existsSync(indexPath), "index.html is missing");
assert.ok(existsSync(stylesheetPath), "stylesheet.css is missing");
assert.ok(existsSync(geoweavePaperPath), "GeoWeave camera-ready PDF is missing");
assert.ok(existsSync(tvcgPaperPath), "IEEE TVCG paper PDF is missing");
assert.ok(existsSync(dsdPaperPath), "ICME DSD paper PDF is missing");
assert.ok(existsSync(resolve(root, "CNAME")), "Production CNAME is missing");
assert.equal(readFileSync(resolve(root, "CNAME"), "utf8").trim(), "zhoufeng.ai", "Production CNAME is incorrect");

const html = readFileSync(indexPath, "utf8");
const css = readFileSync(stylesheetPath, "utf8");

assert.match(html, /<title>Feng Zhou \(周峰\) \| Academic Homepage<\/title>/, "Page title must include the Chinese name");
assert.match(html, /class=["']site-name["'][^>]*>Feng Zhou \(周峰\)<\/a>/, "Header name must include the Chinese name");
assert.match(html, /<h1 id=["']profile-name["']>Feng Zhou \(周峰\)<\/h1>/, "Profile name must include the Chinese name");

const requiredSections = ["about", "news", "research", "experience", "publications", "journey"];
const requiredResearch = ["3D Reconstruction", "3D World Models", "Controllable Generation"];
const requiredVenues = [
  "AAAI 2026",
  "SIGGRAPH Asia 2026",
  "IEEE TVCG 2026",
  "CVPR 2026",
  "ICME 2026",
  "CVPR 2025",
  "IEEE TCSVT 2025",
  "IEEE TPAMI 2025",
  "AAAI 2024",
];
const requiredFacts = [
  "expected to graduate in June 2027",
  "zhoufeng@bupt.edu.cn",
  "Jun 2026 - Present",
  "Nov 2025",
  "May 2026",
  "TOPOS1.0",
  "full-scene point-cloud alignment",
  "native 3D scene generation",
  "2 MiB per scene",
  "09/2026",
  "07/2026",
  "03/2026",
  "I am currently seeking internship or full-time opportunities",
];
const publicationTitles = [
  "SpaceFold: Multiscale 3D Autoencoding for Holistic Panoramic Scene Generation",
  "Initialize to Generalize: A Stronger Initialization Pipeline for Sparse-View 3DGS",
  "GeoWeave: Learning Reliable Cross-View Dependencies for Feed-Forward 3D Reconstruction",
  "DSD: Dual Self-Distillation for Robust Audio Tagging",
  "ResDiT: Evoking the Intrinsic Resolution Scalability in Diffusion Transformers",
  "Exploring Position Encoding in Diffusion U-Net for Training-free High-resolution Image Generation",
  "Controllable Generation with Text-to-Image Diffusion Models: A Survey",
  "OMEGAS: Object Mesh Extraction from Large Scenes Guided by Gaussian Segmentation",
  "Image is All You Need to Empower Large-scale Diffusion Models for In-Domain Generation",
  "Lifting by Image - Leveraging Image Cues for Accurate 3D Human Pose Estimation",
];
const publicationSlugs = ["spacefold", "initialize-to-generalize", "geoweave", "dsd", "resdit", "position-encoding", "controllable-generation-survey", "omegas", "image-is-all-you-need", "lifting-by-image"];
const requiredAuthorLines = [
  "Feng Zhou*</strong>, Xiaojun Xiang*, Xiaoyu Zhang, Zhaopei Han, Pu Cao, Jianqin Yin†, Guofeng Zhang, Haomin Liu",
  "Feng Zhou*</strong>, Pu Cao*, Yiyang Ma, Lu Yang, Yonghao Dang, Jianqin Yin",
  "Feng Zhou*</strong>, Qingfeng Li*, Zinan Lv, Jianqin Yin, Weiqiang Ren, Qian Zhang",
  "Feng Zhou*</strong>, Wenkai Guo*, Pu Cao, Zhicheng Zhang, Jianqin Yin",
  "Yiyang Ma*, <strong>Feng Zhou*</strong>, Pu Cao, Yonghao Dang, Jianqin Yin",
  "Sen Wang, <strong>Feng Zhou</strong>, Zhicheng Zhang, Zehao Wang, Jianqin Yin",
  "Pu Cao*, <strong>Feng Zhou*</strong>, Lu Yang, Tianrui Huang, Qing Song",
  "Lizhi Wang*, <strong>Feng Zhou*</strong>, Bo Yu, Pu Cao, Jianqin Yin",
  "Pu Cao, <strong>Feng Zhou</strong>, Qing Song, Lu Yang",
  "Feng Zhou</strong>, Jianqin Yin, Peiyang Li",
];

for (const section of requiredSections) {
  assert.match(html, new RegExp(`id=["']${section}["']`), `Missing #${section} section`);
  assert.match(html, new RegExp(`href=["']#${section}["']`), `Missing #${section} navigation link`);
}

assert.match(html, /<h2 id=["']journey-title["']>Research Journey &amp; Vision<\/h2>/, "Research journey heading is missing");
assert.ok(html.includes("My research journey has unfolded in two stages."), "Research journey introduction is missing");
assert.ok(html.includes("The first began in the summer of 2022."), "First research stage is missing");
assert.ok(html.includes("The second stage began in late 2025."), "Second research stage is missing");
assert.match(
  html,
  /<strong>I found a long-term goal that I hope to pursue throughout my career:[\s\S]*?uncover\s+new physical laws\.<\/strong>/,
  "The final research vision sentence must be bold",
);

for (const topic of requiredResearch) {
  assert.ok(html.includes(topic), `Missing research direction: ${topic}`);
}

for (const venue of requiredVenues) {
  assert.ok(html.includes(venue), `Missing venue: ${venue}`);
}

for (const fact of requiredFacts) {
  assert.ok(html.includes(fact), `Missing profile fact: ${fact}`);
}

assert.match(
  html,
  /https:\/\/scholar\.google\.com\/citations\?user=1XPQWKIAAAAJ(?:&amp;|&)hl=en/,
  "Google Scholar link is missing or incorrect",
);
assert.match(
  html,
  /href=["']https:\/\/teacher\.bupt\.edu\.cn\/yinjianqin\/zh_CN\/index\.htm["'][^>]*>Prof\. Jianqin Yin<\/a>/,
  "Advisor homepage link is missing or incorrect",
);

const newsDates = ["11/2026", "09/2026", "07/2026", "03/2026", "02/2026", "11/2025", "08/2025", "05/2025", "02/2025", "02/2024"];
let previousNewsOffset = -1;
for (const date of newsDates) {
  const offset = html.indexOf(date, previousNewsOffset + 1);
  assert.ok(offset > previousNewsOffset, `News date is missing or out of order: ${date}`);
  previousNewsOffset = offset;
}

const requiredNewsItems = [
  "A paper on 3D vision was accepted to <strong>IEEE TVCG</strong>.",
  "A paper on 3D vision was accepted to <strong>SIGGRAPH Asia 2026</strong>.",
  "A paper on spatial audio was accepted to <strong>ICME 2026</strong>.",
  "A paper on generative models was accepted to <strong>CVPR 2026</strong>.",
  "A paper on generative models was accepted to <strong>AAAI 2026</strong> as an oral presentation.",
  "A paper on generative models was accepted to <strong>IEEE TPAMI 2025</strong>.",
  "A paper on 3D vision was accepted to <strong>IEEE TCSVT 2025</strong>.",
  "A paper on generative models was accepted to <strong>CVPR 2025</strong>.",
  "A paper on 3D vision was accepted to <strong>AAAI 2024</strong>.",
];
for (const newsItem of requiredNewsItems) {
  assert.ok(html.includes(newsItem), `Missing or incorrect News item: ${newsItem}`);
}

assert.doesNotMatch(html, /panoramic-image|scene-level 3D VAE latent-space design/i, "Outdated InSpatio description remains");

let previousPublicationOffset = -1;
for (const title of publicationTitles) {
  const offset = html.indexOf(title, previousPublicationOffset + 1);
  assert.ok(offset > previousPublicationOffset, `Publication is missing or out of order: ${title}`);
  previousPublicationOffset = offset;
}

const entries = [...html.matchAll(/<article\b[^>]*data-publication=["']([^"']+)["'][^>]*>([\s\S]*?)<\/article>/g)];
assert.deepEqual(entries.map(([, slug]) => slug), publicationSlugs, "Publication order changed");
for (const [, slug, body] of entries) {
  assert.match(body, /<img\b[^>]*\bsrc=["'][^"']+["']/, `Missing thumbnail for ${slug}`);
}

assert.doesNotMatch(html, /publication-placeholder/, "Publication text placeholders must not remain");

for (const authorLine of requiredAuthorLines) {
  assert.ok(html.includes(authorLine), `Publication author line is missing or changed: ${authorLine}`);
}

assert.equal((html.match(/class=["'][^"']*publication-entry(?:\s|["'])/g) ?? []).length, publicationSlugs.length, "Unexpected number of publication entries");
assert.doesNotMatch(html, /featured-publication/, "Publication cards must use consistent styling");
assert.doesNotMatch(css, /\.featured-publication\b/, "Unused featured publication styling must not remain");

const spacefoldEntry = entries.find(([, slug]) => slug === "spacefold")[2];
assert.match(spacefoldEntry, /class="venue">Preprint · November 2026<\/p>/);
assert.match(spacefoldEntry, /href="spacefold\/paper\/main\.pdf">Paper<\/a>/);
assert.match(spacefoldEntry, /href="https:\/\/github\.com\/zss171999645\/SpaceFold">Code<\/a>/);
assert.match(spacefoldEntry, /href="spacefold\/index\.html">Project<\/a>/);
const spacefoldInfo = execFileSync("pdfinfo", [resolve(root, "spacefold/paper/main.pdf")], { encoding: "utf8" });
assert.match(spacefoldInfo, /^Author:\s+Feng Zhou, Xiaojun Xiang, Xiaoyu Zhang, Zhaopei Han, Pu Cao, Jianqin Yin, Guofeng Zhang, Haomin Liu$/m, "SpaceFold must serve the attributed preprint");
const spacefoldFirstPage = execFileSync("pdftotext", ["-layout", "-f", "1", "-l", "1", resolve(root, "spacefold/paper/main.pdf"), "-"], { encoding: "utf8" });
const spacefoldByline = spacefoldFirstPage.split("Abstract")[0].replace(/\s+/g, "").replaceAll("∗", "*");
assert.ok(spacefoldByline.includes("FengZhou1,2*XiaojunXiang2*"), "Check the first author's two affiliations and equal contribution");
assert.ok(spacefoldByline.includes("JianqinYin1†GuofengZhang2,3HaominLiu2"), "Check the corresponding author in the downloadable PDF");
const projectHtml = readFileSync(resolve(root, "spacefold/index.html"), "utf8");
const spacefoldPdfLinks = Array.from(
  (spacefoldEntry + projectHtml).matchAll(/href=["'](?:spacefold\/)?paper\/([^"'?#]+\.pdf)(?:[?#][^"']*)?["']/gi),
  ([, filename]) => filename,
);
assert.deepEqual([...new Set(spacefoldPdfLinks)], ["main.pdf"], "SpaceFold should link only to its public paper");
const publicPdfs = readdirSync(resolve(root, "spacefold/paper")).filter(filename => /\.pdf$/i.test(filename));
assert.deepEqual(publicPdfs.sort(), ["main.pdf"], "The published PDF directory must match the public download");
const projectByline = projectHtml.match(/<footer\b[\s\S]*?<p lang="en">\s*([\s\S]*?)<\/p>/)?.[1];
assert.ok(projectByline, "Missing SpaceFold project-page byline");
const projectAuthorMarks = projectByline.replace(/<\/?sup>/g, "").replace(/,\s+(?=[A-Z])/g, "").replace(/\s+/g, "");
assert.ok(spacefoldByline.includes(projectAuthorMarks), "SpaceFold project-page author marks must match the downloadable paper");

const geoweaveEntry = html.match(/<article[^>]*data-publication=["']geoweave["'][^>]*>([\s\S]*?)<\/article>/i);
assert.ok(geoweaveEntry, "GeoWeave publication entry is missing");
assert.match(geoweaveEntry[1], /<p class=["']venue["']>SIGGRAPH Asia 2026<\/p>/, "GeoWeave acceptance status is incorrect");
assert.match(
  geoweaveEntry[1],
  /href=["']assets\/papers\/siggraph-asia-2026-geoweave\.pdf["']/,
  "GeoWeave paper link is missing or incorrect",
);
assert.match(
  geoweaveEntry[1],
  /href=["']https:\/\/doi\.org\/10\.1145\/3829340\.3842209["']/,
  "GeoWeave DOI link is missing or incorrect",
);
assert.match(
  geoweaveEntry[1],
  /href=["']https:\/\/github\.com\/zss171999645\/GeoWeave["']/,
  "GeoWeave code link is missing or incorrect",
);
assert.match(geoweaveEntry[1], /class=["']publication-links["'][^>]*>[\s\S]*?>Paper<\/a>[\s\S]*?>Code<\/a>[\s\S]*?>DOI<\/a>/, "GeoWeave actions are incomplete");
assert.equal((geoweaveEntry[1].match(/<span aria-hidden=["']true["']>·<\/span>/g) ?? []).length, 2, "GeoWeave actions must have two visible separators");
assert.match(
  html,
  /07\/2026<\/time><span>A paper on 3D vision was accepted to <strong>SIGGRAPH Asia 2026<\/strong>\.<\/span>/,
  "SIGGRAPH Asia News status is incorrect",
);
assert.doesNotMatch(html, /conditionally accepted|Conditional Accept/i, "Conditional acceptance wording must not remain");

const geoweavePdfInfo = execFileSync("pdfinfo", [geoweavePaperPath], { encoding: "utf8" });
const geoweaveFirstPage = execFileSync("pdftotext", ["-f", "1", "-l", "1", geoweavePaperPath, "-"], { encoding: "utf8" });
assert.match(geoweavePdfInfo, /^Pages:\s+11$/m, "GeoWeave paper must use the 11-page camera-ready submission");
assert.match(geoweaveFirstPage, /ZINAN LV/, "GeoWeave camera-ready author list is incomplete");
assert.match(geoweaveFirstPage, /10\.1145\/3829340\.3842209/, "GeoWeave camera-ready DOI is missing");

const tvcgEntry = html.match(/<article[^>]*data-publication=["']initialize-to-generalize["'][^>]*>([\s\S]*?)<\/article>/i);
assert.ok(tvcgEntry, "IEEE TVCG publication entry is missing");
assert.match(tvcgEntry[1], /IEEE TVCG 2026/, "IEEE TVCG acceptance status is incorrect");
assert.match(
  tvcgEntry[1],
  /href=["']assets\/papers\/tvcg-2026-initialize-to-generalize\.pdf["']/,
  "IEEE TVCG paper link is missing or incorrect",
);
assert.match(
  tvcgEntry[1],
  /href=["']https:\/\/github\.com\/zss171999645\/ItG-GS["']/,
  "IEEE TVCG code link is missing or incorrect",
);
assert.match(tvcgEntry[1], /class=["']publication-links["'][^>]*>[\s\S]*?>Paper<\/a>[\s\S]*?>Code<\/a>/, "IEEE TVCG actions are incomplete");
assert.match(tvcgEntry[1], /<span aria-hidden=["']true["']>·<\/span>/, "IEEE TVCG actions must have a visible separator");

const tvcgPdfInfo = execFileSync("pdfinfo", [tvcgPaperPath], { encoding: "utf8" });
const tvcgFirstPage = execFileSync("pdftotext", ["-f", "1", "-l", "1", tvcgPaperPath, "-"], { encoding: "utf8" });
assert.match(tvcgPdfInfo, /^Pages:\s+14$/m, "IEEE TVCG paper must use the 14-page final R3 submission");
assert.match(tvcgFirstPage, /JOURNAL OF LATEX CLASS FILES/, "IEEE TVCG paper must use the IEEE journal layout");
assert.doesNotMatch(tvcgFirstPage, /Preprint Paper/, "The early ICLR-style preprint must not be served");

const sha256 = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");
assert.equal(
  sha256(geoweavePaperPath),
  "009686e0864f80145d02e338fa605d2dc5f11c137d57ce17f3231a37d314e279",
  "GeoWeave must serve the original uncompressed camera-ready PDF",
);
assert.equal(
  sha256(tvcgPaperPath),
  "9881f705bcd41e58de31ddbb5f5ff92870110ca70a0b0243827cf60f1ca7a8ff",
  "IEEE TVCG must serve the original uncompressed final R3 PDF",
);

const dsdEntry = html.match(/<article[^>]*data-publication=["']dsd["'][^>]*>([\s\S]*?)<\/article>/i);
assert.ok(dsdEntry, "ICME DSD publication entry is missing");
assert.match(dsdEntry[1], /href=["']assets\/papers\/icme-2026-dsd\.pdf["']/, "ICME DSD paper link is missing or incorrect");
assert.match(dsdEntry[1], /class=["']publication-links["'][^>]*>[\s\S]*?>Paper<\/a>/, "ICME DSD Paper action is missing");
assert.doesNotMatch(dsdEntry[1], />Code<\/a>/, "ICME DSD must not expose a Code action");

const dsdPdfInfo = execFileSync("pdfinfo", [dsdPaperPath], { encoding: "utf8" });
const dsdFirstPage = execFileSync("pdftotext", ["-f", "1", "-l", "1", dsdPaperPath, "-"], { encoding: "utf8" });
assert.match(dsdPdfInfo, /^Pages:\s+6$/m, "ICME DSD paper must use the supplied 6-page PDF");
assert.match(dsdFirstPage, /DSD: Dual Self-Distillation for Robust Audio/, "ICME DSD paper title is incorrect");

const imageIsAllYouNeedEntry = html.match(/<article[^>]*data-publication=["']image-is-all-you-need["'][^>]*>([\s\S]*?)<\/article>/i);
assert.ok(imageIsAllYouNeedEntry, "Image is All You Need publication entry is missing");
assert.match(
  imageIsAllYouNeedEntry[1],
  /href=["']https:\/\/github\.com\/PRIV-Creation\/In-domain-Generation-Diffusion["']/,
  "Image is All You Need code link is missing or incorrect",
);
assert.match(imageIsAllYouNeedEntry[1], /class=["']publication-links["'][^>]*>[\s\S]*?>Paper<\/a>[\s\S]*?>Code<\/a>/, "Image is All You Need actions are incomplete");
assert.match(imageIsAllYouNeedEntry[1], /<span aria-hidden=["']true["']>·<\/span>/, "Image is All You Need actions must have a visible separator");

const tpamiEntry = html.match(/<article[^>]*data-publication=["']controllable-generation-survey["'][^>]*>([\s\S]*?)<\/article>/i);
assert.ok(tpamiEntry, "IEEE TPAMI publication entry is missing");
assert.match(tpamiEntry[1], /href=["']https:\/\/arxiv\.org\/pdf\/2403\.04279["']/, "IEEE TPAMI paper link is missing or incorrect");
assert.match(tpamiEntry[1], /class=["']publication-links["'][^>]*>[\s\S]*?>Paper<\/a>/, "IEEE TPAMI Paper action is missing");

assert.doesNotMatch(html, />\s*CV\s*</i, "Visible CV links are not allowed in this preview");
assert.doesNotMatch(html, /language[-_ ]?(toggle|switch)|data-lang|>\s*中文\s*</i, "Language controls are not allowed in the English preview");
assert.doesNotMatch(html, /<footer\b|Adapted from the|© 2026 Feng Zhou/i, "Footer credits must not be visible");
assert.doesNotMatch(
  html,
  /href=["']https:\/\/github\.com\/zss171999645\/?["']|>\s*GitHub\s*</i,
  "Personal GitHub profile link must not be visible",
);
assert.doesNotMatch(html, /Alex Morgan|fictional|replace with your|sample content/i, "Template sample content remains in index.html");
assert.doesNotMatch(css, /cursor\.png|cursor-pointer\.png/i, "Template novelty cursors must not be included");

const localReferences = [...html.matchAll(/(?:href|src)=["']([^"']+)["']/g)]
  .map((match) => match[1])
  .filter((reference) => !reference.startsWith("#"))
  .filter((reference) => !/^(?:https?:|mailto:|tel:)/.test(reference));

for (const reference of localReferences) {
  const cleanReference = reference.split(/[?#]/, 1)[0];
  assert.ok(existsSync(resolve(root, cleanReference)), `Missing local resource: ${reference}`);
}

console.log(`Site contract passed (${requiredSections.length} sections, ${requiredFacts.length} profile facts, ${localReferences.length} local resources).`);
