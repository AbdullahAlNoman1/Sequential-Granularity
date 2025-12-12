function getSecurityLevel(temporalCode) {
  const codeStr = String(temporalCode);

  const layeredDepth = codeStr.length;

  if (layeredDepth >= 10) {
    return "Security Level: Omega";
  } else {
    return "Security Level: Sigma";
  }
}

const temporalCode = 20240628;
console.log(getSecurityLevel(temporalCode));
