import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";

const GGUF_VERSION = 3;
const GGUF_TYPE_UINT32 = 4;
const GGUF_TYPE_INT32 = 5;
const GGUF_TYPE_FLOAT32 = 6;
const GGUF_TYPE_BOOL = 7;
const GGUF_TYPE_STRING = 8;
const GGUF_TYPE_ARRAY = 9;
const GGML_TYPE_F32 = 0;
const GGML_TYPE_F16 = 1;
const GGML_TYPE_Q8_0 = 8;
const GGML_TYPE_Q2_K = 10;
const GGML_TYPE_Q4_K = 12;
const GGML_TYPE_Q5_K = 13;
const GGML_TYPE_Q6_K = 14;
const GGML_TYPE_IQ2_XS = 17;
const GGML_TYPE_IQ3_XXS = 18;
const GGML_TYPE_IQ4_XS = 23;
const GGML_TYPE_I8 = 24;

const QWEN_CHAT_TEMPLATE_GZIP_BASE64 = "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";
const QWEN_CHAT_TEMPLATE = gunzipSync(Buffer.from(QWEN_CHAT_TEMPLATE_GZIP_BASE64, "base64"));
const QWEN_Q2_CHAT_TEMPLATE_GZIP_BASE64 = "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";
const QWEN_Q2_CHAT_TEMPLATE = gunzipSync(
  Buffer.from(QWEN_Q2_CHAT_TEMPLATE_GZIP_BASE64, "base64")
);
const GLM52_CHAT_TEMPLATE_GZIP_BASE64 = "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";
const GLM52_CHAT_TEMPLATE = gunzipSync(Buffer.from(GLM52_CHAT_TEMPLATE_GZIP_BASE64, "base64"));

const DS4_TENSOR_SIGNATURE = [
  "token_embd.weight",
  "output.weight",
  "output_norm.weight",
  "blk.0.attn_q_a.weight",
  "blk.0.ffn_gate_inp.weight",
  "blk.0.ffn_gate_exps.weight"
] as const;

const DS4_UINT32_METADATA = [
  "deepseek4.block_count",
  "deepseek4.embedding_length",
  "deepseek4.attention.head_count",
  "deepseek4.attention.head_count_kv",
  "deepseek4.attention.key_length",
  "deepseek4.attention.value_length",
  "deepseek4.rope.dimension_count",
  "deepseek4.attention.q_lora_rank",
  "deepseek4.attention.output_lora_rank",
  "deepseek4.attention.output_group_count",
  "deepseek4.expert_count",
  "deepseek4.expert_used_count",
  "deepseek4.expert_feed_forward_length",
  "deepseek4.expert_shared_count",
  "deepseek4.hash_layer_count",
  "deepseek4.attention.sliding_window",
  "deepseek4.attention.indexer.head_count",
  "deepseek4.attention.indexer.key_length",
  "deepseek4.attention.indexer.top_k",
  "deepseek4.hyper_connection.count",
  "deepseek4.hyper_connection.sinkhorn_iterations"
] as const;

const DS4_FLOAT32_METADATA = [
  "deepseek4.rope.freq_base",
  "deepseek4.attention.compress_rope_freq_base",
  "deepseek4.expert_weights_scale",
  "deepseek4.attention.layer_norm_rms_epsilon",
  "deepseek4.hyper_connection.epsilon"
] as const;

function uint32(value: number): Buffer {
  const buffer = Buffer.allocUnsafe(4);
  buffer.writeUInt32LE(value, 0);
  return buffer;
}

function uint64(value: number): Buffer {
  const buffer = Buffer.allocUnsafe(8);
  buffer.writeBigUInt64LE(BigInt(value), 0);
  return buffer;
}

function float32(value: number): Buffer {
  const buffer = Buffer.allocUnsafe(4);
  buffer.writeFloatLE(value, 0);
  return buffer;
}

function int32(value: number): Buffer {
  const buffer = Buffer.allocUnsafe(4);
  buffer.writeInt32LE(value, 0);
  return buffer;
}

function ggufString(value: string): Buffer {
  const bytes = Buffer.from(value, "utf8");
  return Buffer.concat([uint64(bytes.length), bytes]);
}

function stringMetadata(key: string, value: string): Buffer {
  return Buffer.concat([
    ggufString(key),
    uint32(GGUF_TYPE_STRING),
    ggufString(value)
  ]);
}

function stringBufferMetadata(key: string, value: Buffer): Buffer {
  return Buffer.concat([
    ggufString(key),
    uint32(GGUF_TYPE_STRING),
    uint64(value.length),
    value
  ]);
}

function uint32Metadata(key: string, value: number): Buffer {
  return Buffer.concat([
    ggufString(key),
    uint32(GGUF_TYPE_UINT32),
    uint32(value)
  ]);
}

function float32Metadata(key: string, value: number): Buffer {
  return Buffer.concat([
    ggufString(key),
    uint32(GGUF_TYPE_FLOAT32),
    float32(value)
  ]);
}

function boolMetadata(key: string, value: boolean): Buffer {
  return Buffer.concat([
    ggufString(key),
    uint32(GGUF_TYPE_BOOL),
    Buffer.from([value ? 1 : 0])
  ]);
}

function arrayMetadata(key: string, itemType: number, items: Buffer[]): Buffer {
  return Buffer.concat([
    ggufString(key),
    uint32(GGUF_TYPE_ARRAY),
    uint32(itemType),
    uint64(items.length),
    ...items
  ]);
}

function repeatedEmptyStringArrayMetadata(key: string, count: number): Buffer {
  return Buffer.concat([
    ggufString(key),
    uint32(GGUF_TYPE_ARRAY),
    uint32(GGUF_TYPE_STRING),
    uint64(count),
    Buffer.alloc(count * 8)
  ]);
}

function glm52TokenTypeMetadata(invalid = false): Buffer {
  const count = 154_880;
  const values = Buffer.allocUnsafe(count * 4);
  for (let token = 0; token < count; token += 1) {
    const value = token <= 154_819 ? 1
      : token <= 154_840 ? 3
        : token <= 154_851 ? 4
          : token <= 154_855 ? 3
            : 5;
    values.writeInt32LE(value, token * 4);
  }
  if (invalid) values[0] ^= 1;
  return Buffer.concat([
    ggufString("tokenizer.ggml.token_type"),
    uint32(GGUF_TYPE_ARRAY),
    uint32(GGUF_TYPE_INT32),
    uint64(count),
    values
  ]);
}

function qwenExpectedTokenType(token: number): number {
  if (token <= 248_043) return 1;
  if (token <= 248_057) return 3;
  if (token <= 248_059) return 4;
  if (token <= 248_065) return 3;
  if (token <= 248_069) return 4;
  if (token <= 248_076) return 3;
  return 5;
}

function qwenTokenTypeMetadata(): Buffer {
  const count = 248_320;
  const values = Buffer.allocUnsafe(count * 4);
  for (let token = 0; token < count; token += 1) {
    values.writeInt32LE(qwenExpectedTokenType(token), token * 4);
  }
  return Buffer.concat([
    ggufString("tokenizer.ggml.token_type"),
    uint32(GGUF_TYPE_ARRAY),
    uint32(GGUF_TYPE_INT32),
    uint64(count),
    values
  ]);
}

function shapedTensorDescriptor(name: string, type: number, dimensions: readonly number[]): Buffer {
  return Buffer.concat([
    ggufString(name),
    uint32(dimensions.length),
    ...dimensions.map(uint64),
    uint32(type),
    uint64(0)
  ]);
}

export interface Ds4GgufFixtureOptions {
  canonical?: boolean;
  includeVocabSize?: boolean;
  nativeExpertMajorV2?: boolean;
  vocabSize?: number;
}

/**
 * Builds a small GGUF v3 header that satisfies Hebrus Studio's DS4 preflight. It has
 * the required metadata types and tensor-name signature, but no model weights.
 */
export function createDs4GgufFixture(options: Ds4GgufFixtureOptions = {}): Buffer {
  const metadata = [
    stringMetadata("general.architecture", "deepseek4"),
    ...DS4_UINT32_METADATA.map((key) => uint32Metadata(key, 1)),
    ...DS4_FLOAT32_METADATA.map((key) => float32Metadata(key, 1)),
    boolMetadata("deepseek4.expert_weights_norm", true),
    arrayMetadata("deepseek4.attention.compress_ratios", GGUF_TYPE_UINT32, [uint32(1)]),
    arrayMetadata("deepseek4.swiglu_clamp_exp", GGUF_TYPE_FLOAT32, [float32(1)]),
    arrayMetadata("tokenizer.ggml.tokens", GGUF_TYPE_STRING, [ggufString("token")]),
    arrayMetadata("tokenizer.ggml.merges", GGUF_TYPE_STRING, [ggufString("t oken")])
  ];
  if (options.includeVocabSize !== false) {
    metadata.push(uint32Metadata("deepseek4.vocab_size", options.vocabSize ?? 129_280));
  }

  const nativeExpertMajorV2 = !options.canonical && options.nativeExpertMajorV2 !== false;
  const tensors = nativeExpertMajorV2
    ? [
        ...DS4_TENSOR_SIGNATURE.filter((name) => name !== "blk.0.ffn_gate_exps.weight").map((name) => ({ name, type: GGML_TYPE_F32, dimensions: [1] })),
        { name: "ds4.expert_major.v2", type: GGML_TYPE_I8, dimensions: [4096] }
      ]
    : DS4_TENSOR_SIGNATURE.map((name) => ({ name, type: GGML_TYPE_F32, dimensions: [1] }));

  return Buffer.concat([
    Buffer.from("GGUF", "ascii"),
    uint32(GGUF_VERSION),
    uint64(tensors.length),
    uint64(metadata.length),
    ...metadata,
    ...tensors.map((tensor) => shapedTensorDescriptor(tensor.name, tensor.type, tensor.dimensions))
  ]);
}

interface GlmTensorFixture {
  dimensions: readonly number[];
  name: string;
  type: number;
}

const GLM52_NATIVE_TENSOR_COUNT = 1297;
const GLM52_EXPERT_STORE_BYTES = 240_987_951_104;

function createGlm52NativeTensorLayout(): GlmTensorFixture[] {
  const tensors: GlmTensorFixture[] = [];
  const add = (name: string, type: number, ...dimensions: number[]) => {
    tensors.push({ dimensions, name, type });
  };

  add("token_embd.weight", GGML_TYPE_F16, 6144, 154_880);
  add("output_norm.weight", GGML_TYPE_F32, 6144);
  add("output.weight", GGML_TYPE_Q8_0, 6144, 154_880);

  add("blk.0.attn_norm.weight", GGML_TYPE_F32, 6144);
  add("blk.0.attn_q_a.weight", GGML_TYPE_Q8_0, 6144, 2048);
  add("blk.0.attn_q_b.weight", GGML_TYPE_Q8_0, 2048, 16_384);
  add("blk.0.attn_kv_a_mqa.weight", GGML_TYPE_Q8_0, 6144, 576);
  add("blk.0.attn_k_b.weight", GGML_TYPE_Q8_0, 192, 512, 64);
  add("blk.0.attn_v_b.weight", GGML_TYPE_Q8_0, 512, 256, 64);
  add("blk.0.attn_output.weight", GGML_TYPE_Q8_0, 16_384, 6144);
  add("blk.0.ffn_gate.weight", GGML_TYPE_Q8_0, 6144, 12_288);
  add("blk.0.ffn_up.weight", GGML_TYPE_Q8_0, 6144, 12_288);
  add("blk.0.ffn_down.weight", GGML_TYPE_Q8_0, 12_288, 6144);

  add("blk.3.ffn_gate_inp.weight", GGML_TYPE_F16, 6144, 256);
  add("blk.3.exp_probs_b.bias", GGML_TYPE_F32, 256);
  add("blk.3.ffn_gate_shexp.weight", GGML_TYPE_Q8_0, 6144, 2048);
  add("blk.3.ffn_up_shexp.weight", GGML_TYPE_Q8_0, 6144, 2048);
  add("blk.3.ffn_down_shexp.weight", GGML_TYPE_Q8_0, 2048, 6144);

  add("blk.78.indexer.attn_q_b.weight", GGML_TYPE_Q8_0, 2048, 4096);
  add("blk.78.indexer.attn_k.weight", GGML_TYPE_Q8_0, 6144, 128);
  add("blk.78.indexer.proj.weight", GGML_TYPE_Q8_0, 6144, 32);
  add("blk.78.eh_proj.weight", GGML_TYPE_F16, 12_288, 6144);
  add("blk.78.enorm.weight", GGML_TYPE_F32, 6144);
  add("blk.78.hnorm.weight", GGML_TYPE_F32, 6144);
  add("blk.78.shared_head.norm.weight", GGML_TYPE_F32, 6144);
  return tensors;
}

export interface Ds4Glm52GgufFixtureOptions {
  expertCount?: number;
  expertStoreBytes?: number;
  includeCanonicalRoutedTensor?: boolean;
  invalidChatTemplate?: boolean;
  invalidTokenTypes?: boolean;
  tensorCount?: number;
}

/**
 * Builds a payload-free GLM-5.2 ExpertMajor v2 header. The metadata values,
 * selected tensor geometry, opaque store extent, and total tensor count mirror
 * the qualified production artifact while dummy descriptors stand in for the
 * remaining non-routed tensors.
 */
export function createDs4Glm52GgufFixture(options: Ds4Glm52GgufFixtureOptions = {}): Buffer {
  const chatTemplate = Buffer.from(GLM52_CHAT_TEMPLATE);
  if (options.invalidChatTemplate) chatTemplate[0] ^= 1;
  const metadata = [
    stringMetadata("general.architecture", "glm-dsa"),
    uint32Metadata("glm-dsa.block_count", 79),
    uint32Metadata("glm-dsa.context_length", 1_048_576),
    uint32Metadata("glm-dsa.embedding_length", 6144),
    uint32Metadata("glm-dsa.feed_forward_length", 12_288),
    uint32Metadata("glm-dsa.attention.head_count", 64),
    uint32Metadata("glm-dsa.attention.head_count_kv", 1),
    uint32Metadata("glm-dsa.attention.key_length", 576),
    uint32Metadata("glm-dsa.attention.value_length", 512),
    uint32Metadata("glm-dsa.attention.q_lora_rank", 2048),
    uint32Metadata("glm-dsa.attention.kv_lora_rank", 512),
    uint32Metadata("glm-dsa.attention.key_length_mla", 256),
    uint32Metadata("glm-dsa.attention.value_length_mla", 256),
    float32Metadata("glm-dsa.attention.layer_norm_rms_epsilon", 1e-5),
    uint32Metadata("glm-dsa.rope.dimension_count", 64),
    float32Metadata("glm-dsa.rope.freq_base", 8_000_000),
    boolMetadata("glm-dsa.rope.interleave", true),
    uint32Metadata("glm-dsa.expert_count", options.expertCount ?? 256),
    uint32Metadata("glm-dsa.expert_used_count", 8),
    uint32Metadata("glm-dsa.expert_group_count", 1),
    uint32Metadata("glm-dsa.expert_group_used_count", 1),
    uint32Metadata("glm-dsa.expert_gating_func", 2),
    uint32Metadata("glm-dsa.expert_feed_forward_length", 2048),
    uint32Metadata("glm-dsa.expert_shared_count", 1),
    float32Metadata("glm-dsa.expert_weights_scale", 2.5),
    boolMetadata("glm-dsa.expert_weights_norm", true),
    uint32Metadata("glm-dsa.leading_dense_block_count", 3),
    uint32Metadata("glm-dsa.nextn_predict_layers", 1),
    uint32Metadata("glm-dsa.vocab_size", 154_880),
    uint32Metadata("glm-dsa.attention.indexer.head_count", 32),
    uint32Metadata("glm-dsa.attention.indexer.key_length", 128),
    uint32Metadata("glm-dsa.attention.indexer.top_k", 2048),
    uint32Metadata("glm-dsa.attention.indexer.top_k_freq", 4),
    uint32Metadata("glm-dsa.attention.indexer.skip_top_k_offset", 3),
    boolMetadata("glm-dsa.attention.indexer.share_for_mtp_iteration", true),
    boolMetadata("glm-dsa.attention.indexer.rope_interleave", true),
    stringMetadata("tokenizer.ggml.model", "gpt2"),
    stringMetadata("tokenizer.ggml.pre", "glm4"),
    repeatedEmptyStringArrayMetadata("tokenizer.ggml.tokens", 154_880),
    glm52TokenTypeMetadata(options.invalidTokenTypes),
    repeatedEmptyStringArrayMetadata("tokenizer.ggml.merges", 321_649),
    uint32Metadata("tokenizer.ggml.eos_token_id", 154_820),
    uint32Metadata("tokenizer.ggml.padding_token_id", 154_821),
    uint32Metadata("tokenizer.ggml.bos_token_id", 154_822),
    uint32Metadata("tokenizer.ggml.eot_token_id", 154_827),
    uint32Metadata("tokenizer.ggml.unknown_token_id", 154_820),
    uint32Metadata("tokenizer.ggml.eom_token_id", 154_829),
    stringBufferMetadata("tokenizer.chat_template", chatTemplate)
  ];

  const tensors = createGlm52NativeTensorLayout();
  if (options.includeCanonicalRoutedTensor) {
    tensors.push({
      name: "blk.3.ffn_gate_exps.weight",
      type: GGML_TYPE_Q2_K,
      dimensions: [6144, 2048, 256]
    });
  }
  const desiredTensorCount = options.tensorCount ?? GLM52_NATIVE_TENSOR_COUNT;
  const dummyCount = desiredTensorCount - tensors.length - 1;
  if (dummyCount < 0) throw new Error("GLM fixture tensor count is smaller than its pinned signature");
  for (let index = 0; index < dummyCount; index += 1) {
    tensors.push({ name: `fixture.glm.non_routed.${index}`, type: GGML_TYPE_F32, dimensions: [1] });
  }
  tensors.push({
    name: "ds4.expert_major.v2",
    type: GGML_TYPE_I8,
    dimensions: [options.expertStoreBytes ?? GLM52_EXPERT_STORE_BYTES]
  });

  return Buffer.concat([
    Buffer.from("GGUF", "ascii"),
    uint32(GGUF_VERSION),
    uint64(tensors.length),
    uint64(metadata.length),
    ...metadata,
    ...tensors.map((tensor) => shapedTensorDescriptor(tensor.name, tensor.type, tensor.dimensions))
  ]);
}

interface QwenTensorFixture {
  dimensions: readonly number[];
  name: string;
  type: number;
}

export type Qwen35MoeFixtureProfile = "mlx-affine4-g64" | "q2-k-xl";

function createQwen35MoeTensorLayout(
  profile: Qwen35MoeFixtureProfile
): QwenTensorFixture[] {
  const tensors: QwenTensorFixture[] = [];
  const add = (name: string, type: number, ...dimensions: number[]) => {
    tensors.push({ dimensions, name, type });
  };
  const dense = (name: string, q2Type: number, ...dimensions: number[]) => {
    add(name, profile === "q2-k-xl" ? q2Type : GGML_TYPE_Q8_0, ...dimensions);
  };

  dense("token_embd.weight", GGML_TYPE_Q5_K, 2048, 248_320);
  add("output_norm.weight", GGML_TYPE_F32, 2048);
  dense("output.weight", GGML_TYPE_Q4_K, 2048, 248_320);

  for (let layer = 0; layer < 40; layer += 1) {
    const prefix = `blk.${layer}`;
    add(`${prefix}.attn_norm.weight`, GGML_TYPE_F32, 2048);
    add(`${prefix}.post_attention_norm.weight`, GGML_TYPE_F32, 2048);

    if ((layer + 1) % 4 === 0) {
      dense(`${prefix}.attn_q.weight`, GGML_TYPE_Q5_K, 2048, 8192);
      dense(`${prefix}.attn_k.weight`, GGML_TYPE_Q6_K, 2048, 512);
      dense(`${prefix}.attn_v.weight`, GGML_TYPE_Q6_K, 2048, 512);
      dense(`${prefix}.attn_output.weight`, GGML_TYPE_Q5_K, 4096, 2048);
      add(`${prefix}.attn_q_norm.weight`, GGML_TYPE_F32, 256);
      add(`${prefix}.attn_k_norm.weight`, GGML_TYPE_F32, 256);
    } else {
      const recurrentType = layer === 1 ? GGML_TYPE_Q6_K : GGML_TYPE_Q5_K;
      dense(`${prefix}.attn_gate.weight`, recurrentType, 2048, 4096);
      dense(`${prefix}.attn_qkv.weight`, recurrentType, 2048, 8192);
      add(`${prefix}.ssm_a`, GGML_TYPE_F32, 32);
      add(`${prefix}.ssm_alpha.weight`, GGML_TYPE_F32, 2048, 32);
      add(`${prefix}.ssm_beta.weight`, GGML_TYPE_F32, 2048, 32);
      add(`${prefix}.ssm_conv1d.weight`, GGML_TYPE_F32, 4, 8192);
      add(`${prefix}.ssm_dt.bias`, GGML_TYPE_F32, 32);
      add(`${prefix}.ssm_norm.weight`, GGML_TYPE_F32, 128);
      dense(`${prefix}.ssm_out.weight`, GGML_TYPE_Q6_K, 4096, 2048);
    }

    add(`${prefix}.ffn_gate_inp.weight`, GGML_TYPE_F32, 2048, 256);
    add(`${prefix}.ffn_gate_exps.weight`, GGML_TYPE_Q4_K, 2048, 512, 256);
    add(`${prefix}.ffn_up_exps.weight`, GGML_TYPE_Q4_K, 2048, 512, 256);
    add(`${prefix}.ffn_down_exps.weight`, GGML_TYPE_Q4_K, 512, 2048, 256);
    add(`${prefix}.ffn_gate_inp_shexp.weight`, GGML_TYPE_F32, 2048);
    const sharedGateType = layer === 1 ? GGML_TYPE_Q6_K : GGML_TYPE_Q5_K;
    const sharedDownType = layer === 1 ? GGML_TYPE_Q8_0 : GGML_TYPE_Q6_K;
    dense(`${prefix}.ffn_gate_shexp.weight`, sharedGateType, 2048, 512);
    dense(`${prefix}.ffn_up_shexp.weight`, sharedGateType, 2048, 512);
    dense(`${prefix}.ffn_down_shexp.weight`, sharedDownType, 512, 2048);
  }

  return tensors;
}

function qwen35MoeRoutedType(
  profile: Qwen35MoeFixtureProfile,
  layer: number,
  role: number
): number {
  if (profile === "mlx-affine4-g64") return GGML_TYPE_Q4_K;
  if (role < 2) return layer === 1 ? GGML_TYPE_IQ3_XXS : GGML_TYPE_IQ2_XS;
  return layer === 1 || layer === 34 || layer === 38 || layer === 39
    ? GGML_TYPE_IQ4_XS
    : GGML_TYPE_IQ3_XXS;
}

function qwen35MoeExpertBytes(type: number, d0: number, d1: number): number {
  const blockBytes = type === GGML_TYPE_Q4_K ? 144
    : type === GGML_TYPE_IQ2_XS ? 74
      : type === GGML_TYPE_IQ3_XXS ? 98
        : type === GGML_TYPE_IQ4_XS ? 136
          : 0;
  if (blockBytes === 0 || d0 % 256 !== 0) {
    throw new Error(`Unsupported Qwen routed fixture type ${type}`);
  }
  return d0 / 256 * d1 * blockBytes;
}

function createQwen35MoeStoreManifest(
  profile: Qwen35MoeFixtureProfile,
  storeBytes: number,
  storage: "mlx-affine4-g64" | "ggml",
  invalidManifest: boolean
): Buffer {
  const headerBytes = 256;
  const layerBytes = 224;
  const descriptors = Buffer.alloc(40 * layerBytes);
  let layerOffset = 12_288;

  for (let layer = 0; layer < 40; layer += 1) {
    const base = layer * layerBytes;
    descriptors.writeUInt32LE(layer, base);
    descriptors.writeUInt32LE(256, base + 4);
    let recordBytes = 0;
    for (let role = 0; role < 3; role += 1) {
      const component = base + 32 + role * 56;
      const type = qwen35MoeRoutedType(profile, layer, role);
      const d0 = role < 2 ? 2048 : 512;
      const d1 = role < 2 ? 512 : 2048;
      const expertBytes = qwen35MoeExpertBytes(type, d0, d1);
      descriptors.writeUInt32LE(role, component);
      descriptors.writeUInt32LE(type, component + 4);
      descriptors.writeUInt32LE(3, component + 8);
      descriptors.writeUInt32LE(256, component + 12);
      descriptors.writeBigUInt64LE(BigInt(d0), component + 16);
      descriptors.writeBigUInt64LE(BigInt(d1), component + 24);
      descriptors.writeBigUInt64LE(256n, component + 32);
      descriptors.writeBigUInt64LE(BigInt(expertBytes), component + 40);
      descriptors.writeBigUInt64LE(BigInt(recordBytes), component + 48);
      recordBytes += expertBytes;
    }
    const physicalLayerBytes = recordBytes * 256;
    descriptors.writeBigUInt64LE(BigInt(recordBytes), base + 8);
    descriptors.writeBigUInt64LE(BigInt(layerOffset), base + 16);
    descriptors.writeBigUInt64LE(BigInt(physicalLayerBytes), base + 24);
    layerOffset += physicalLayerBytes;
  }
  if (layerOffset !== storeBytes) {
    throw new Error(`Qwen routed fixture manifest covers ${layerOffset} bytes, expected ${storeBytes}`);
  }
  if (invalidManifest) {
    descriptors.writeUInt32LE(GGML_TYPE_Q6_K, 36);
  }

  const header = Buffer.alloc(headerBytes);
  header.write("DS4EXPV2", 0, "ascii");
  header.writeUInt32LE(2, 8);
  header.writeUInt32LE(headerBytes, 12);
  header.writeUInt32LE(3, 16);
  header.writeUInt32LE(8, 20);
  header.writeUInt32LE(40, 24);
  header.writeUInt32LE(256, 28);
  header.writeBigUInt64LE(733n, 32);
  header.writeBigUInt64LE(40n, 40);
  header.writeBigUInt64LE(BigInt(descriptors.length), 48);
  header.writeBigUInt64LE(BigInt(headerBytes), 56);
  header.writeBigUInt64LE(12_288n, 64);
  header.writeBigUInt64LE(BigInt(storeBytes - 12_288), 72);
  header.writeBigUInt64LE(BigInt(storeBytes), 80);
  header.writeBigUInt64LE(1n, 88);
  if (storage === "mlx-affine4-g64") {
    header.writeUInt32LE(1, 160);
    header.writeUInt32LE(64, 164);
  }
  const digest = createHash("sha256").update(header).update(descriptors).digest();
  digest.copy(header, 168);
  return Buffer.concat([header, descriptors]);
}

export interface Ds4QwenGgufFixtureOptions {
  canonical?: boolean;
  expertStoreBytes?: number;
  includeCanonicalRoutedTensor?: boolean;
  invalidStoreManifest?: boolean;
  invalidChatTemplate?: boolean;
  paddingTokenId?: number;
  profile?: Qwen35MoeFixtureProfile;
  /** Recreates the original Unsloth artifact's unsupported output quant. */
  rawUnslothLayout?: boolean;
  legacyExpertMajorV1?: boolean;
  expertStorage?: "mlx-affine4-g64" | "ggml";
}

/**
 * Builds a header-only fixture for DS4's normalized Qwen3.6 35B A3B
 * `qwen35moe` contract. The production runtime still performs value, payload,
 * and chat-template validation when it opens a real model.
 */
export function createDs4QwenGgufFixture(options: Ds4QwenGgufFixtureOptions = {}): Buffer {
  const profile = options.profile ?? "mlx-affine4-g64";
  const chatTemplate = Buffer.from(
    profile === "q2-k-xl" ? QWEN_Q2_CHAT_TEMPLATE : QWEN_CHAT_TEMPLATE
  );
  if (options.invalidChatTemplate) chatTemplate[0] ^= 1;
  const metadata = [
    stringMetadata("general.architecture", "qwen35moe"),
    uint32Metadata("qwen35moe.block_count", 40),
    uint32Metadata("qwen35moe.context_length", 262_144),
    uint32Metadata("qwen35moe.embedding_length", 2048),
    uint32Metadata("qwen35moe.attention.head_count", 16),
    uint32Metadata("qwen35moe.attention.head_count_kv", 2),
    uint32Metadata("qwen35moe.attention.key_length", 256),
    uint32Metadata("qwen35moe.attention.value_length", 256),
    uint32Metadata("qwen35moe.rope.dimension_count", 64),
    arrayMetadata("qwen35moe.rope.dimension_sections", GGUF_TYPE_INT32, [11, 11, 10, 0].map(int32)),
    float32Metadata("qwen35moe.rope.freq_base", 10_000_000),
    float32Metadata("qwen35moe.attention.layer_norm_rms_epsilon", 1e-6),
    uint32Metadata("qwen35moe.expert_count", 256),
    uint32Metadata("qwen35moe.expert_used_count", 8),
    uint32Metadata("qwen35moe.expert_feed_forward_length", 512),
    uint32Metadata("qwen35moe.expert_shared_feed_forward_length", 512),
    uint32Metadata("qwen35moe.ssm.conv_kernel", 4),
    uint32Metadata("qwen35moe.ssm.state_size", 128),
    uint32Metadata("qwen35moe.ssm.group_count", 16),
    uint32Metadata("qwen35moe.ssm.time_step_rank", 32),
    uint32Metadata("qwen35moe.ssm.inner_size", 4096),
    uint32Metadata("qwen35moe.full_attention_interval", 4),
    stringMetadata("tokenizer.ggml.model", "gpt2"),
    stringMetadata("tokenizer.ggml.pre", "qwen35"),
    repeatedEmptyStringArrayMetadata("tokenizer.ggml.tokens", 248_320),
    qwenTokenTypeMetadata(),
    repeatedEmptyStringArrayMetadata("tokenizer.ggml.merges", 247_587),
    uint32Metadata("tokenizer.ggml.bos_token_id", 248_044),
    uint32Metadata(
      "tokenizer.ggml.padding_token_id",
      options.paddingTokenId ?? (profile === "q2-k-xl" ? 248_055 : 248_044)
    ),
    uint32Metadata("tokenizer.ggml.eos_token_id", 248_046),
    boolMetadata("tokenizer.ggml.add_bos_token", false),
    stringBufferMetadata("tokenizer.chat_template", chatTemplate)
  ];
  const tensors = createQwen35MoeTensorLayout(profile);
  if (options.rawUnslothLayout) {
    for (const tensor of tensors) {
      if (tensor.name === "output.weight" ||
          ["blk.34.ffn_down_exps.weight", "blk.38.ffn_down_exps.weight", "blk.39.ffn_down_exps.weight"].includes(tensor.name)) {
        tensor.type = GGML_TYPE_Q6_K;
      }
    }
  }
  if (options.legacyExpertMajorV1) {
    const canonical = tensors.filter((tensor) => !/^blk\.\d+\.ffn_(?:gate|up|down)_exps\.weight$/.test(tensor.name));
    tensors.splice(0, tensors.length, ...canonical, {
      name: "ds4.expert_major.v1",
      type: GGML_TYPE_I8,
      dimensions: [4096]
    });
  } else if (!options.canonical) {
    const routed = tensors.filter((tensor) => /^blk\.\d+\.ffn_(?:gate|up|down)_exps\.weight$/.test(tensor.name));
    const nonRouted = tensors.filter((tensor) => !/^blk\.\d+\.ffn_(?:gate|up|down)_exps\.weight$/.test(tensor.name));
    const defaultStoreBytes = profile === "q2-k-xl"
      ? 10_527_715_328
      : 18_119_405_568;
    tensors.splice(0, tensors.length, ...nonRouted, {
      name: "ds4.expert_major.v2",
      type: GGML_TYPE_I8,
      dimensions: [options.expertStoreBytes ?? defaultStoreBytes]
    });
    if (options.includeCanonicalRoutedTensor && routed[0]) tensors.push(routed[0]);
  }

  const directory = Buffer.concat([
    Buffer.from("GGUF", "ascii"),
    uint32(GGUF_VERSION),
    uint64(tensors.length),
    uint64(metadata.length),
    ...metadata,
    ...tensors.map((tensor) => shapedTensorDescriptor(tensor.name, tensor.type, tensor.dimensions))
  ]);
  if (options.canonical || options.legacyExpertMajorV1) return directory;

  const padding = Buffer.alloc((32 - directory.length % 32) % 32);
  const storeBytes = profile === "q2-k-xl" ? 10_527_715_328 : 18_119_405_568;
  const storage = options.expertStorage ?? (
    profile === "q2-k-xl" ? "ggml" : "mlx-affine4-g64"
  );
  const storeManifest = createQwen35MoeStoreManifest(
    profile,
    storeBytes,
    storage,
    options.invalidStoreManifest ?? false
  );
  return Buffer.concat([directory, padding, storeManifest]);
}
