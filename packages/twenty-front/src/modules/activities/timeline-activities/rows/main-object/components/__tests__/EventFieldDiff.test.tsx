import { i18n } from '@lingui/core';
import { I18nProvider } from '@lingui/react';
import { render } from '@testing-library/react';
import { Provider as JotaiProvider } from 'jotai';
import { MemoryRouter } from 'react-router-dom';
import { FieldMetadataType } from 'twenty-shared/types';

import { TimelineActivityContext } from '@/activities/timeline-activities/contexts/TimelineActivityContext';
import { EventFieldDiff } from '@/activities/timeline-activities/rows/main-object/components/EventFieldDiff';
import { type FieldMetadataItem } from '@/object-metadata/types/FieldMetadataItem';
import { getTestEnrichedObjectMetadataItemsMock } from '~/testing/utils/getTestEnrichedObjectMetadataItemsMock';

const personMetadataItem = getTestEnrichedObjectMetadataItemsMock().find(
  (item) => item.nameSingular === 'person',
)!;

const jobTitleFieldMetadataItem = personMetadataItem.fields.find(
  (field) => field.name === 'jobTitle',
)!;

const stageFieldMetadataItem: FieldMetadataItem = {
  ...jobTitleFieldMetadataItem,
  id: 'field-stage',
  name: 'stage',
  label: 'Stage',
  type: FieldMetadataType.SELECT,
  options: [
    { id: 'open', label: 'Open', value: 'OPEN', color: 'gray', position: 0 },
    { id: 'won', label: 'Won', value: 'WON', color: 'green', position: 1 },
  ],
};

const renderEventFieldDiff = ({
  before,
  after,
  fieldMetadataItem = jobTitleFieldMetadataItem,
}: {
  before: unknown;
  after: unknown;
  fieldMetadataItem?: FieldMetadataItem;
}) =>
  render(
    <I18nProvider i18n={i18n}>
      <JotaiProvider>
        <MemoryRouter>
          <TimelineActivityContext.Provider value={{ recordId: 'person-id' }}>
            <EventFieldDiff
              fieldDiff={{ before, after }}
              mainObjectMetadataItem={personMetadataItem}
              fieldMetadataItem={fieldMetadataItem}
              diffArtificialRecordStoreId="event-id--field-id"
            />
          </TimelineActivityContext.Provider>
        </MemoryRouter>
      </JotaiProvider>
    </I18nProvider>,
  );

describe('EventFieldDiff', () => {
  it('should show the previous value before the new value', () => {
    const { container } = renderEventFieldDiff({
      before: 'Designer',
      after: 'Head of Design',
    });

    expect(container).toHaveTextContent(/Designer\s*→\s*Head of Design$/);
  });

  it('should show select option labels on both sides', () => {
    const { container } = renderEventFieldDiff({
      before: 'OPEN',
      after: 'WON',
      fieldMetadataItem: stageFieldMetadataItem,
    });

    expect(container).toHaveTextContent(/Stage\s*Open\s*→\s*Won$/);
  });

  it('should show Empty as the previous value when a field is filled in', () => {
    const { container } = renderEventFieldDiff({
      before: '',
      after: 'Designer',
    });

    expect(container).toHaveTextContent(/Empty\s*→\s*Designer$/);
  });

  it('should show Empty as the new value when a field is cleared', () => {
    const { container } = renderEventFieldDiff({
      before: 'Designer',
      after: null,
    });

    expect(container).toHaveTextContent(/Designer\s*→\s*Empty$/);
  });
});
