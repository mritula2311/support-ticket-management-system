const BLOCKED_EXTENSIONS = ['.exe', '.bat', '.cmd', '.ps1', '.js', '.vbs'];
const EICAR_SIGNATURE = 'X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*';

export const runBasicVirusScan = ({ originalName, buffer }) => {
  const lowerName = String(originalName || '').toLowerCase();

  if (BLOCKED_EXTENSIONS.some((ext) => lowerName.endsWith(ext))) {
    return {
      clean: false,
      reason: 'Blocked file extension',
    };
  }

  const content = buffer.toString('utf8');
  if (content.includes(EICAR_SIGNATURE)) {
    return {
      clean: false,
      reason: 'EICAR signature detected',
    };
  }

  return {
    clean: true,
    reason: 'No known signature detected',
  };
};
