import { styled } from '@linaria/react';

import { EventFieldDiffValue } from '@/activities/timeline-activities/rows/main-object/components/EventFieldDiffValue';
import { EventFieldDiffValueEffect } from '@/activities/timeline-activities/rows/main-object/components/EventFieldDiffValueEffect';
import { type EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';
import { type FieldMetadataItem } from '@/object-metadata/types/FieldMetadataItem';
import { Trans } from '@lingui/react/macro';
import { themeCssVariables } from 'twenty-ui/theme';

type EventFieldDiffSnapshotValueProps = {
  value: unknown;
  mainObjectMetadataItem: EnrichedObjectMetadataItem;
  fieldMetadataItem: FieldMetadataItem;
  diffArtificialRecordStoreId: string;
};

const StyledEmptyValue = styled.div`
  color: ${themeCssVariables.font.color.tertiary};
`;

const isValueEmpty = (value: unknown): boolean =>
  value === null || value === undefined || value === '';

const isSnapshotEmpty = (value: unknown): boolean =>
  isValueEmpty(value) ||
  (typeof value === 'object' &&
    value !== null &&
    Object.values(value).every(isValueEmpty));

export const EventFieldDiffSnapshotValue = ({
  value,
  mainObjectMetadataItem,
  fieldMetadataItem,
  diffArtificialRecordStoreId,
}: EventFieldDiffSnapshotValueProps) => {
  if (isSnapshotEmpty(value)) {
    return (
      <StyledEmptyValue>
        <Trans>Empty</Trans>
      </StyledEmptyValue>
    );
  }

  return (
    <>
      <EventFieldDiffValueEffect
        diffArtificialRecordStoreId={diffArtificialRecordStoreId}
        mainObjectMetadataItem={mainObjectMetadataItem}
        fieldMetadataItem={fieldMetadataItem}
        diffRecord={value as Record<string, unknown>}
      />
      <EventFieldDiffValue
        diffArtificialRecordStoreId={diffArtificialRecordStoreId}
        mainObjectMetadataItem={mainObjectMetadataItem}
        fieldMetadataItem={fieldMetadataItem}
      />
    </>
  );
};
