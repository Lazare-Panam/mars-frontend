'use client';

import { useState } from 'react';
import { Box, Typography, IconButton, Collapse } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

interface Props {
  title: string;
  /** Short line under the title, e.g. how many items are inside. */
  subtitle?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export default function CollapsibleSection({ title, subtitle, defaultOpen = true, children }: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <>
      <Box
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen((o) => !o);
          }
        }}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          cursor: 'pointer',
          // a clear tappable bar: underline, and no big gap when it's closed
          pb: 2,
          borderBottom: '1px solid',
          borderColor: 'divider',
          mb: open ? { xs: 4, md: 6 } : 0,
          userSelect: 'none',
          '&:hover .cs-chevron': { bgcolor: 'primary.main', color: '#fff', borderColor: 'primary.main' },
          '&:focus-visible': {
            outline: (t) => `2px solid ${t.palette.primary.main}`,
            outlineOffset: 4,
          },
        }}
      >
        <Box>
          <Typography
            component="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '1.6rem', md: '2rem' },
              letterSpacing: '-0.02em',
            }}
          >
            {title}
          </Typography>
          {subtitle && (
            <Typography sx={{ color: 'text.secondary', fontSize: '0.9rem', mt: 0.5 }}>
              {subtitle} · {open ? 'Tap To Hide' : 'Tap To Show'}
            </Typography>
          )}
        </Box>
        <IconButton
          className="cs-chevron"
          aria-label={open ? `Collapse ${title}` : `Expand ${title}`}
          size="small"
          sx={{
            flexShrink: 0,
            width: 40,
            height: 40,
            border: '1.5px solid',
            borderColor: 'primary.main',
            color: 'primary.main',
            transition: 'background-color 0.2s ease, color 0.2s ease',
          }}
        >
          <ExpandMoreIcon
            sx={{
              transform: open ? 'rotate(180deg)' : 'none',
              transition: 'transform 0.2s ease',
            }}
          />
        </IconButton>
      </Box>
      <Collapse in={open} timeout="auto" unmountOnExit>
        {children}
      </Collapse>
    </>
  );
}
